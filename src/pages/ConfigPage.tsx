import { useEffect, useRef, useState } from 'react';
import { useTextes } from '../TextContext';
import { WEREWOLVES_TEAM, useRolesDefinitions } from '../constants';
import CustomAlert from '../game/components/UI/CustomAlert';
import CustomConfirm from '../game/components/UI/CustomConfirm';
import OptionsManager from '../game/components/core/OptionsManager';
import PlayersManager from '../game/components/core/PlayersManager';
import RolesPool from '../game/components/core/RolesPool';
import { Option } from '../game/types/Option';
import { Player } from '../game/types/Player';
import { Role } from '../game/types/Role';
import { RolesPoolRef } from '../game/types/RolesPoolRef';
import { AlertProps } from '../game/types/props/components/AlertProps';
import { getNumberOfPlayersInTeam } from '../game/utils/players';

import {
  ConfirmDataProps
} from '../game/types/props/components/ConfirmDataProps';

function ConfigPage() {
  const { textes } = useTextes();
  const ROLES_DEFINITIONS = useRolesDefinitions();

  const rolesPoolRef = useRef<RolesPoolRef | null>(null);

  const [players, setPlayers] = useState<Player[]>(() => {
    const saved = localStorage.getItem('players');
    return saved ? JSON.parse(saved) : [];
  });

  const [rolesPool, setRolesPool] = useState<Role[]>(() => {
    const saved = localStorage.getItem('rolesPool');
    return saved ? JSON.parse(saved) : [];
  });

  const [options, setOptions] = useState<Option[]>(() => {
    const saved = localStorage.getItem('options');
    return saved ? JSON.parse(saved) : [];
  });

  const [alert, setAlert] = useState<AlertProps>();
  const [confirmData, setConfirmData] = useState<ConfirmDataProps>();

  useEffect(() => {
    localStorage.setItem('players', JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem('rolesPool', JSON.stringify(rolesPool));
  }, [rolesPool]);

  useEffect(() => {
    localStorage.setItem('options', JSON.stringify(options));
  }, [options]);

  function resetGame() {
    if (!confirm(textes.common.configPage.alertTextReset)) return;
    setPlayers([]);
    setRolesPool([]);
    setOptions([]);
  }

  function startGame() {
    if (isConfigValid()) {
      setAlert(undefined);
      setConfirmData({
        message: textes.common.configPage.alertTextStart,
        onConfirm: () => {
          if (rolesPoolRef?.current) {
            rolesPoolRef.current.ignoreNextChangeRef.current = true;
          }
          cleanPool();
          window.location.href = '/game';
          setConfirmData(undefined);
        },
        onCancel: () => {
          setConfirmData(undefined);
        }
      });
    }
  }

  function uid(prefix = 'id') {
    return prefix + Math.random().toString(36).slice(2, 9);
  }

  function addPlayer(name = '') {
    setPlayers((s) => {
      const newPlayers = [...s, { id: uid('p'), name, role: null, alive: true, lover: false }];
      return newPlayers.map((p, index) => ({ ...p, seat: index + 1 }));
    });
  }

  function completePlayersForClassicPreset(numberOfPlayers: number) {
    const numberOfCurrentPlayers = players.length;
    const playersToAdd = numberOfPlayers - numberOfCurrentPlayers;
    if (playersToAdd > 0) {
      for (let i = 0; i < playersToAdd; i++) {
        addPlayer(`${textes.common.player} ${numberOfCurrentPlayers + i + 1}`);
      }
    }
  }

  function cleanPool() {
    const roleCount = {};
    players.forEach(player => {
      if (player.role != null) {
        roleCount[player.role] = (roleCount[player.role] || 0) + 1;
      }
    });

    const updatedPool = rolesPool
      .map(role => {
        const count = roleCount[role.id] || 0;
        const newQuantity = Math.max((role.quantity ?? 0) - count, 0);

        return { ...role, quantity: newQuantity };
      })
      .filter(role => {
        const keep = role.quantity > 0;
        return keep;
      });

    setRolesPool(updatedPool);
  }

  function getTextNeededRoles() {
    let neededRolesNumber = players.length;
    const hasThief = rolesPool.some(role => role.id === 'thief');
    if (hasThief) neededRolesNumber += 2;

    const lines = [
      `${textes.common.numberOfRolesNeededInPool} ${neededRolesNumber}`,
      `+ ${players.length} ${textes.common.numberOfRolesForPlayers}`
    ];

    if (hasThief) {
      lines.push(textes.thief.info);
    }

    return lines.join('\n   ');
  }

  function getNumberNeededRoles() {
    let neededRolesNumber = players.length;
    const hasThief = rolesPool.some(role => role.id === 'thief');
    if (hasThief) neededRolesNumber += 2;
    return neededRolesNumber;
  }

  function isConfigValid() {
    const numberWerewolves = getNumberOfPlayersInTeam(players, WEREWOLVES_TEAM, ROLES_DEFINITIONS);
    const numberPlayers = players.length;
    const isTherePlayersWithoutRole = players.some(p => p.role === null || p.role === undefined || p.role === '');
    const isTherePlayersWithoutName = players.some(p => p.name.trim() === '');

    const names = players.map(p => p.name.trim().toLowerCase());
    const hasDuplicateNames = new Set(names).size !== names.length;

    const neededRolesNumber = getNumberNeededRoles();

    let realRolesNumber = 0;
    rolesPool.forEach(r => {
      for (let i = 0; i < (r.quantity ?? 0); i++) {
        realRolesNumber++;
      }
    });

    if (numberWerewolves < 1) {
      setAlert({ message: textes.errors.atLeast1Werewolf, type: 'error', duration: 10000, onClose: () => setAlert(undefined) });
      return false;
    }
    if (numberPlayers <= 2) {
      setAlert({ message: textes.errors.atLeast3Players, type: 'error', duration: 10000, onClose: () => setAlert(undefined) });
      return false;
    }
    if (isTherePlayersWithoutRole) {
      setAlert({ message: textes.errors.allPlayersMustHaveRoles, type: 'error', duration: 10000, onClose: () => setAlert(undefined) });
      return false;
    }
    if (isTherePlayersWithoutName) {
      setAlert({ message: textes.errors.allPlayersMustHaveNames, type: 'error', duration: 10000, onClose: () => setAlert(undefined) });
      return false;
    }
    if (hasDuplicateNames) {
      setAlert({ message: textes.errors.somePlayersHaveSameName, type: 'error', duration: 10000, onClose: () => setAlert(undefined) });
      return false;
    }
    if (neededRolesNumber > realRolesNumber) {
      setAlert({
        message: (
          <div className='space-y-1'>
            <div className='font-semibold mb-1'>
              {textes.errors.notGoodNumberOfRoles}
            </div>

            {getTextNeededRoles()
              .split('\n')
              .map((line, index) => (
                <div
                  key={index}
                  className={'text-black'}
                >
                  {line}
                </div>
              ))}
          </div>
        ),
        type: 'error',
        duration: 10000,
        onClose: () => setAlert(undefined),
      });

      return false;
    }

    return true;
  }

  return (
    <div className='min-h-screen bg-gray-50 sm:p-6'>
      <div className='max-w-6xl mx-auto sm:rounded-2xl shadow p-6 grid gap-6 2xl:grid-cols-3'>
        <div className='2xl:col-span-2'>
          <h1 className='text-2xl font-bold mb-2'>{textes.common.configPage.header1}</h1>
          <p className='text-sm text-gray-600 mb-4'>{textes.common.configPage.header2}</p>

          <RolesPool rolesPool={rolesPool} setRolesPool={setRolesPool} players={players} setPlayers={setPlayers} setAlert={setAlert} getTextNeededRoles={getTextNeededRoles} getNumberNeededRoles={getNumberNeededRoles} completePlayersForClassicPreset={completePlayersForClassicPreset} ref={rolesPoolRef} />
          <PlayersManager players={players} setPlayers={setPlayers} rolesPool={rolesPool} addPlayer={addPlayer} />
          <OptionsManager options={options} setOptions={setOptions}></OptionsManager>


          <button className='px-2 py-1 mr-2 bg-red-600 text-white rounded hover:bg-red-800 transition-colors' onClick={resetGame}>{textes.common.configPage.resetButton}</button>
          <button className='px-2 py-1 mr-2 bg-green-600 text-white rounded hover:bg-green-800 transition-colors' onClick={startGame}>{textes.common.configPage.startButton}</button>
        </div>
      </div>

      {alert && (
        <CustomAlert
          message={alert.message}
          type={alert.type}
          duration={alert.duration}
          onClose={() => setAlert(undefined)}
        />
      )}

      {confirmData && (
        <CustomConfirm
          message={confirmData.message}
          onConfirm={confirmData.onConfirm}
          onCancel={confirmData.onCancel}
        />
      )}

      <footer className='max-w-6xl m-6 sm:mx-auto sm:mt-6 text-sm text-gray-500'>
        {textes.common.configPage.footer}
      </footer>
    </div>
  );
}

export default ConfigPage;
