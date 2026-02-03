import { DndContext, DragEndEvent, closestCenter } from '@dnd-kit/core';
import { SortablePlayer } from './SortablePlayer';
import { useTextes } from '../../../TextContext';

import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';

import {
  PlayersManagerProps
} from '../../types/props/components/PlayersManagerProps';

const PlayersManager = ({ players, setPlayers, rolesPool }: PlayersManagerProps) => {
  const { textes } = useTextes();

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

  function updateSeats() {
    setPlayers((s) => s.map((p, index) => ({ ...p, seat: index + 1 })));
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setPlayers((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
      updateSeats();
    }
  };

  return (
    <div className='bg-gray-200 p-4 rounded-lg mb-4'>
      <h2 className='font-semibold mb-2'>{textes.common.playersManager.title}</h2>
      <p className='italic text-gray-600 mb-4'>{textes.common.playersManager.description}</p>
      <div className='mt-3 space-y-2'>

        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={players.map(p => p.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col">
              {players.map((p) => (
                <SortablePlayer
                  key={p.id}
                  p={p}
                  updatePlayer={updatePlayer}
                  getRolesPoolWithoutRolesAlreadyChosen={getRolesPoolWithoutRolesAlreadyChosen}
                  removePlayer={removePlayer}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      <div className='flex flex-wrap gap-2 mt-2'>
        <div className='flex flex-wrap gap-2 mt-2'>
          <button
            className='px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-800 transition-colors'
            onClick={() => addPlayer('')}
          >
            {textes.common.playersManager.addPlayer}
          </button>
          <button
            className='px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-800 transition-colors'
            onClick={randomizeRoles}
          >
            {textes.common.playersManager.randomizeRoles}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayersManager;