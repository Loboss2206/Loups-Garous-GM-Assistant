import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useRolesDefinitions } from '../../../constants';
import { useTextes } from '../../../TextContext';
import { getRoleName } from '../../utils/players';

import {
    SortablePlayerProps
} from '../../types/props/components/SortablePlayerProps';

export function SortablePlayer({ p, updatePlayer, getRolesPoolWithoutRolesAlreadyChosen, removePlayer }: SortablePlayerProps) {
    const { textes } = useTextes();
    const ROLES_DEFINITIONS = useRolesDefinitions();

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: p.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 1,
        position: 'relative' as const,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`p-2 rounded flex items-center justify-between gap-2 border mb-2 shadow-sm ${p.alive ? 'bg-white' : 'bg-red-50 opacity-80'
                } ${isDragging ? 'shadow-lg ring-2 ring-blue-500' : ''}`}
        >
            <div className='flex flex-1 items-center gap-3'>
                <div {...attributes} {...listeners} className="cursor-grab p-2 touch-none select-none text-gray-400">
                    ⣿
                </div>
                <div className='flex flex-wrap items-center gap-2 min-w-0 w-full'>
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
                                    {getRoleName(role.id, ROLES_DEFINITIONS)} ({role.quantity})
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
        </div>
    );
}