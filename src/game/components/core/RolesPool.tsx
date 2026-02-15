import { useTextes } from '../../../TextContext';
import { RolesPoolProps } from '../../types/props/components/RolesPoolProps';
import { getRoleName } from '../../utils/players';
import NumberInputModal from '../UI/NumberInputModal';
import ToolTip from '../UI/ToolTip';

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react';

import {
  CUPID_ID,
  HUNTER_ID,
  LITTLE_GIRL_ID,
  OTHER_TEAM,
  OTHER_TEAM_EMOJI,
  SEER_ID,
  THIEF_ID,
  VILLAGER_ID,
  VILLAGE_TEAM,
  VILLAGE_TEAM_EMOJI,
  WEREWOLF_ID,
  WEREWOLVES_TEAM,
  WEREWOLVES_TEAM_EMOJI,
  WITCH_ID,
  useRolesDefinitions
} from '../../../constants';

function RolesPoolComponent({ rolesPool, setRolesPool, setAlert, players, setPlayers, getTextNeededRoles, getNumberNeededRoles, completePlayersForClassicPreset }: RolesPoolProps, ref) {
  const { textes } = useTextes();
  const ROLES_DEFINITIONS = useRolesDefinitions();
  const prevRolesPoolRef = useRef(rolesPool);
  const ignoreNextChangeRef = useRef(false);
  const ignoreNextAlertRef = useRef(false);

  const [showPlayerCountModal, setShowPlayerCountModal] = useState(false);

  const selectedRoles = rolesPool.reduce(
    (total, r) => total + (r.quantity ?? 0),
    0
  );

  const neededRoles = getNumberNeededRoles();
  const isValid = selectedRoles >= neededRoles;

  useImperativeHandle(ref, () => ({
    ignoreNextChangeRef
  }));

  useEffect(() => {
    if (ignoreNextChangeRef.current) {
      ignoreNextChangeRef.current = false;
      prevRolesPoolRef.current = rolesPool;
      return;
    }

    const thief = rolesPool.find(r => r.id === THIEF_ID);
    const prevThief = prevRolesPoolRef.current.find(r => r.id === THIEF_ID);

    if (thief && !prevThief) {
      const silent = ignoreNextAlertRef.current;
      ignoreNextAlertRef.current = false;

      addRoleToPool(VILLAGER_ID, silent);
      addRoleToPool(VILLAGER_ID, silent);

      if (!silent) {
        setAlert({
          message: textes.common.rolespool.textAlert3,
          type: 'info',
          duration: 5000,
          onClose: () => setAlert(undefined)
        });
      }
    }

    prevRolesPoolRef.current = rolesPool;
    onChangeRolesPool();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rolesPool]);

  function onChangeRolesPool() {
    const chosenCounts = players.reduce((acc, p) => {
      if (!p.role) return acc;
      acc[p.role] = (acc[p.role] || 0) + 1;
      return acc;
    }, {});

    ROLES_DEFINITIONS.forEach(role => {
      const alreadyUsed = chosenCounts[role.id] || 0;
      const roleFromRolesPool = rolesPool.find((r) => role.id === r.id);
      const remaining = roleFromRolesPool ? (roleFromRolesPool.quantity ?? 0) - alreadyUsed : -1;

      if (remaining < 0) {
        setPlayers(prevPlayers =>
          prevPlayers.map(p =>
            p.role === role.id ? { ...p, role: null } : p
          )
        );
      }
    });
  }

  function addRoleToPool(roleId, ignoreAlerts = false) {
    setRolesPool((prev) => {
      const existing = prev.find((r) => r.id === roleId);
      if (existing) {
        return prev.map((r) => {
          if (r.id === roleId) {
            if ((r.max ?? 0) > (r.quantity ?? 0)) return { ...r, quantity: (r.quantity ?? 0) + 1 };
            else {
              if (!ignoreAlerts) {
                setAlert({
                  message: `${textes.common.rolespool.textAlert1} ${r.name} ${textes.common.rolespool.textAlert2} (${r?.max} max.)`,
                  type: 'warning',
                  duration: 2000,
                  onClose: () => setAlert(undefined)
                });
              }
            }
          }
          return r;
        });
      }
      const roleDef = ROLES_DEFINITIONS.find((r) => r.id === roleId);

      if (!roleDef) {
        return prev;
      }

      return [...prev, { ...roleDef, quantity: 1 }];
    });
  }

  function removeRoleFromPool(roleId) {
    setRolesPool((prev) =>
      prev
        .map((r) =>
          r.id === roleId ? { ...r, quantity: (r.quantity ?? 0) - 1 } : r
        )
        .filter((r) => (r.quantity ?? 0) > 0)
    );
  }

  function clearRolesPool() {
    setRolesPool([]);
    prevRolesPoolRef.current = [];
  }

  function fillWithClassicPreset() {
    setShowPlayerCountModal(true);
  }

  function handlePlayerCountConfirm(numPlayers: number) {
    setShowPlayerCountModal(false);

    if (numPlayers < 3) {
      setAlert({
        message: textes.common.rolespool.textAlert4,
        type: 'warning',
        duration: 3000,
        onClose: () => setAlert(undefined)
      });
      return;
    }

    completePlayersForClassicPreset(numPlayers);

    runSilently(() => {
      switch (numPlayers) {
        case 3:
          fillRolesPool([WEREWOLF_ID, SEER_ID, WITCH_ID]);
          break;

        case 4:
          fillRolesPool([WEREWOLF_ID, SEER_ID, WITCH_ID, CUPID_ID]);
          break;

        case 5:
          fillRolesPool([WEREWOLF_ID, SEER_ID, WITCH_ID, CUPID_ID, HUNTER_ID]);
          break;

        case 6:
          fillRolesPool([WEREWOLF_ID, SEER_ID, WITCH_ID, CUPID_ID, HUNTER_ID, LITTLE_GIRL_ID]);
          break;

        case 7:
          fillRolesPool([WEREWOLF_ID, SEER_ID, WITCH_ID, CUPID_ID, HUNTER_ID, LITTLE_GIRL_ID, THIEF_ID]);
          break;

        default: {
          const baseRoles = [
            WEREWOLF_ID, SEER_ID, WITCH_ID, CUPID_ID, HUNTER_ID, LITTLE_GIRL_ID, THIEF_ID, WEREWOLF_ID
          ];

          const extraSlots = numPlayers - baseRoles.length;

          if (extraSlots <= 0) {
            fillRolesPool(baseRoles);
            break;
          }

          const extraWerewolves = Math.floor(extraSlots / 4);
          const extraVillagers = extraSlots - extraWerewolves;

          fillRolesPool([
            ...baseRoles,
            ...Array(extraVillagers).fill(VILLAGER_ID),
            ...Array(extraWerewolves).fill(WEREWOLF_ID)
          ]);

          break;
        }
      }
    });
  }

  function runSilently(action) {
    ignoreNextAlertRef.current = true;
    action();
  }

  function fillRolesPool(roles: string[]) {
    clearRolesPool();
    roles.forEach((r) => {
      addRoleToPool(r, true);
    })
  }

  return (
    <div className='bg-gray-200 p-4 rounded-lg mb-4'>
      <h2 className='text-lg font-bold mb-2'>{textes.common.rolespool.title}</h2>
      <p className='italic text-gray-600'>
        {textes.common.rolespool.description}
      </p>


      <h3 className='text-lg font-semibold mt-4 mb-2'>➕ {textes.common.rolespool.addRoles}</h3>

      <div className='flex gap-2 flex-wrap mt-2'>
        {ROLES_DEFINITIONS.map((r) => (
          <button key={r.id} className='bg-gray-300 px-2 py-1 border rounded' onClick={() => addRoleToPool(r.id)}>{r.name}</button>
        ))}
      </div>

      <div className='flex items-center gap-2 mt-4 mb-2 w-full'>
        <h3 className='text-lg font-semibold flex flex-wrap items-center gap-x-2 gap-y-1 w-full'>
          <span className="whitespace-nowrap shrink-0">
            📦 {selectedRoles} {textes.common.rolespool.selectedRoles}
            {' '}
            ({neededRoles} {textes.common.rolespool.needed})
          </span>

          {!isValid && (
            <span className='text-sm text-yellow-600 whitespace-nowrap shrink-0'>
              ⚠️ {textes.common.rolespool.missingRoles}
            </span>
          )}

          <ToolTip content={getTextNeededRoles().split('\n').map((line, index) => (
            <div key={index} className={index === 0 ? 'text-red-400 font-bold' : 'text-white'}>
              {line}
            </div>
          ))} />

        </h3>
      </div>

      <div className='gap-2 mt-2'>
        <div className='gap-4 mt-4'>
          {/* Village */}
          {rolesPool.some(r =>
            ROLES_DEFINITIONS.find(role => r.id === role.id && role.team === VILLAGE_TEAM)
          ) && (
              <>
                <h3 className='font-semibold text-green-700 flex items-center gap-2 mb-2'>
                  {VILLAGE_TEAM_EMOJI} {textes.common.rolespool.village}
                </h3>
                {rolesPool
                  .filter(r =>
                    ROLES_DEFINITIONS.find(role => r.id === role.id && role.team === VILLAGE_TEAM)
                  )
                  .map(r => (
                    <div
                      key={r.id}
                      className='flex items-center justify-between bg-green-50 p-2 rounded shadow-sm'
                    >
                      <span className='font-medium'>{r.emoji}&nbsp;&nbsp;&nbsp;{getRoleName(r.id, ROLES_DEFINITIONS)}</span>
                      <div className='flex items-center gap-2'>
                        <button
                          className='bg-green-200 px-2 rounded hover:bg-green-300'
                          onClick={() => removeRoleFromPool(r.id)}
                        >
                          -
                        </button>
                        <span className='w-6 text-center font-semibold'>{r.quantity}</span>
                        <button
                          className='bg-green-200 px-2 rounded hover:bg-green-300'
                          onClick={() => addRoleToPool(r.id)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
              </>
            )}

          {/* Werewolves */}
          {rolesPool.some(r =>
            ROLES_DEFINITIONS.find(role => r.id === role.id && role.team === WEREWOLVES_TEAM)
          ) && (
              <>
                <h3 className='text-lg font-bold text-red-700 flex items-center gap-2 mt-4 mb-2'>
                  {WEREWOLVES_TEAM_EMOJI} {textes.common.rolespool.werewolves}
                </h3>
                {rolesPool
                  .filter(r =>
                    ROLES_DEFINITIONS.find(role => r.id === role.id && role.team === WEREWOLVES_TEAM)
                  )
                  .map(r => (
                    <div
                      key={r.id}
                      className='flex items-center justify-between bg-red-50 p-2 rounded shadow-sm'
                    >
                      <span className='font-medium'>{r.emoji}&nbsp;&nbsp;&nbsp;{getRoleName(r.id, ROLES_DEFINITIONS)}</span>
                      <div className='flex items-center gap-2'>
                        <button
                          className='bg-red-200 px-2 rounded hover:bg-red-300'
                          onClick={() => removeRoleFromPool(r.id)}
                        >
                          -
                        </button>
                        <span className='w-6 text-center font-semibold'>{r.quantity}</span>
                        <button
                          className='bg-red-200 px-2 rounded hover:bg-red-300'
                          onClick={() => addRoleToPool(r.id)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
              </>
            )}

          {/* Others */}
          {rolesPool.some(r =>
            ROLES_DEFINITIONS.find(role => r.id === role.id && role.team === OTHER_TEAM)
          ) && (
              <>
                <h3 className='text-lg font-bold text-purple-700 flex items-center gap-2 mt-4 mb-2'>
                  {OTHER_TEAM_EMOJI} {textes.common.rolespool.others}
                </h3>
                {rolesPool
                  .filter(r =>
                    ROLES_DEFINITIONS.find(role => r.id === role.id && role.team === OTHER_TEAM)
                  )
                  .map(r => (
                    <div
                      key={r.id}
                      className='flex items-center justify-between bg-purple-50 p-2 rounded shadow-sm'
                    >
                      <span className='font-medium'>{r.emoji}&nbsp;&nbsp;&nbsp;{getRoleName(r.id, ROLES_DEFINITIONS)}</span>
                      <div className='flex items-center gap-2'>
                        <button
                          className='bg-purple-200 px-2 rounded hover:bg-purple-300'
                          onClick={() => removeRoleFromPool(r.id)}
                        >
                          -
                        </button>
                        <span className='w-6 text-center font-semibold'>{r.quantity}</span>
                        <button
                          className='bg-purple-200 px-2 rounded hover:bg-purple-300'
                          onClick={() => addRoleToPool(r.id)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
              </>
            )}

        </div>
      </div>

      <div className='flex gap-2 mt-4'>
        <button className='px-2 py-1 bg-red-600 text-white rounded hover:bg-red-800 transition-colors' onClick={clearRolesPool}>{textes.common.rolespool.clear}</button>
        <button className='px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-800 transition-colors' onClick={fillWithClassicPreset}>{textes.common.rolespool.loadPreset}</button>
      </div>

      <NumberInputModal
        isOpen={showPlayerCountModal}
        onClose={() => setShowPlayerCountModal(false)}
        onConfirm={handlePlayerCountConfirm}
        title={textes.common.rolespool.inputModal.title}
        placeholder="Ex: 8"
        min={3}
      />
    </div>
  );
}

export default forwardRef(RolesPoolComponent);