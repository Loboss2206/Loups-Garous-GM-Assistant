import { useState } from 'react';
import { useTextes } from '../../../TextContext';

import {
  PlayersManagerProps
} from '../../types/props/components/PlayersManagerProps';

const PlayersManager = ({ players, setPlayers, rolesPool }: PlayersManagerProps) => {
  const { textes } = useTextes();

  const [seatA, setSeatA] = useState(-1);
  const [seatB, setSeatB] = useState(-1);

  function uid(prefix = 'id') {
    return prefix + Math.random().toString(36).slice(2, 9);
  }

  function addPlayer(name = '') {
    setPlayers((s) => {
      const newPlayers = [...s, { id: uid('p'), name, role: null, alive: true, lover: false }];
      return newPlayers.map((p, index) => ({ ...p, seat: index + 1 }));
    });
  }

  function removePlayer(id) {
    setPlayers((s) => {
      const filtered = s.filter((p) => p.id !== id);
      return filtered.map((p, index) => ({ ...p, seat: index + 1 }));
    });
  }

  function updatePlayer(id, patch) {
    setPlayers((s) => s.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }


  function randomizeRoles() {
    const pool: string[] = [];
    rolesPool.forEach(r => {
      for (let i = 0; i < (r.quantity ?? 0); i++) {
        pool.push(r.id);
      }
    });

    // Shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const newPlayers = players.map((p, i) => ({ ...p, role: pool[i] }));
    setPlayers(newPlayers);
  }

  function getRolesPoolWithoutRolesAlreadyChosen() {
    const chosenCounts = players.reduce((acc, p) => {
      if (!p.role) return acc;
      acc[p.role] = (acc[p.role] || 0) + 1;
      return acc;
    }, {});

    const updatedPool = rolesPool.map(role => {
      const alreadyUsed = chosenCounts[role.id] || 0;
      const remaining = Math.max((role.quantity ?? 0) - alreadyUsed, 0);

      return {
        ...role,
        quantity: remaining
      };
    });

    return updatedPool;
  }

  function swapPlayers(seatA, seatB) {
    setPlayers(prev => {
      const newPlayers = [...prev];

      const indexA = newPlayers.findIndex(p => p.seat === seatA);
      const indexB = newPlayers.findIndex(p => p.seat === seatB);

      if (indexA === -1 || indexB === -1) return prev;

      const tempSeat = newPlayers[indexA].seat;
      newPlayers[indexA].seat = newPlayers[indexB].seat;
      newPlayers[indexB].seat = tempSeat;

      return newPlayers.sort((a, b) => a.seat - b.seat);
    });
  }

  return (
    <div className='bg-gray-200 p-4 rounded-lg mb-4'>
      <h2 className='font-semibold mb-2'>{textes.common.playersManager.title}</h2>
      <p className='italic text-gray-600 mb-4'>{textes.common.playersManager.description}</p>
      <div className='mt-3 space-y-2'>

        {players.map((p) => (
          <div
            key={p.id}
            className={`p-2 rounded flex flex-wrap items-center justify-between gap-2 ${p.alive ? 'bg-white' : 'bg-red-50 opacity-80'
              }`}
          >
            <div className='flex flex-wrap items-center gap-2 sm:gap-3 min-w-0 w-full'>
              <div className='w-16 text-sm text-gray-500 flex-shrink-0'>
                {textes.common.playersManager.seat} #{p.seat}
              </div>

              <input
                value={p.name}
                onChange={(e) => updatePlayer(p.id, { name: e.target.value })}
                placeholder={textes.common.playersManager.playerName}
                className='border rounded px-2 py-1 flex-1 min-w-[160px] max-w-[250px] outline-none focus:ring-1 focus:ring-blue-500'
              />

              <select
                value={p.role || ''}
                onChange={(e) => updatePlayer(p.id, { role: e.target.value })}
                className='border rounded px-2 py-1 flex-1 min-w-[140px] max-w-[200px] bg-white'
              >
                <option value=''>({textes.common.playersManager.noRole})</option>
                {getRolesPoolWithoutRolesAlreadyChosen().map(role => {
                  const isSelectedValue = role.id === p.role;
                  return (
                    <option
                      key={role.id}
                      value={role.id}
                      disabled={role.quantity === 0 && !isSelectedValue}
                    >
                      {role.name} ({role.quantity})
                    </option>
                  );
                })}
              </select>

              <button
                className='sm:ml-auto px-3 py-1 border rounded text-red-600 hover:bg-red-200 transition-colors flex-shrink-0'
                onClick={() => removePlayer(p.id)}
              >
                {textes.common.playersManager.remove}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className='flex flex-wrap gap-2 mt-2'>
        <div className='flex flex-wrap gap-2 mt-2'>
          <button
            className='px-2 py-1 bg-blue-600 text-white rounded'
            onClick={() => addPlayer('')}
          >
            {textes.common.playersManager.addPlayer}
          </button>
          <button
            className='px-2 py-1 bg-blue-600 text-white rounded'
            onClick={randomizeRoles}
          >
            {textes.common.playersManager.randomizeRoles}
          </button>
        </div>

        <div className='flex flex-wrap gap-2 mt-2'>
          <input
            type='number'
            min='1'
            placeholder={textes.common.playersManager.seat + ' A'}
            onChange={(e) => setSeatA(parseInt(e.target.value, 10))}
            className='border px-2 py-1 rounded w-24'
          />
          <input
            type='number'
            min='1'
            placeholder={textes.common.playersManager.seat + ' B'}
            onChange={(e) => setSeatB(parseInt(e.target.value, 10))}
            className='border px-2 py-1 rounded w-24'
          />
          <button
            className='px-3 py-1 bg-purple-600 text-white rounded'
            onClick={() => swapPlayers(seatA, seatB)}
          >
            {textes.common.playersManager.swap}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayersManager;