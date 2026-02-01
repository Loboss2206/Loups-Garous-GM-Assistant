import { getItemDisplay } from '../../utils/players';
import { useRolesDefinitions } from '../../../constants';

import {
    ChoiceDisplayProps
} from '../../types/props/components/ChoiceDisplayProps';

export default function ChoiceDisplay({ items, functionOnSelect, selectedItem, displayDoNothingItem, textDoNothing }: ChoiceDisplayProps) {
    const ROLES_DEFINITIONS = useRolesDefinitions();
    return (
        <div className='flex flex-wrap justify-center gap-3 sm:gap-6 mt-3 sm:mt-6'>
            {items.map((item) => {
                const isSelected = Array.isArray(selectedItem)
                    ? selectedItem.includes(item)
                    : selectedItem === item;
                return (
                    <button
                        key={`${item.name}-${Math.random()}`}
                        type='button'
                        aria-pressed={isSelected}
                        onClick={() => functionOnSelect(item)}
                        className={`sm:px-6 sm:py-2 px-4 py-1.5 border rounded-md transition-colors shadow-sm ${isSelected
                            ? 'bg-blue-500 text-white border-blue-700'
                            : 'bg-blue-200 hover:bg-blue-300 border-blue-300'
                            }`}
                    >
                        {getItemDisplay(item, ROLES_DEFINITIONS)}
                    </button>
                );
            })}

            {displayDoNothingItem && (
                <button
                    key='doNothing'
                    type='button'
                    aria-pressed={selectedItem === null}
                    onClick={() => functionOnSelect(null)}
                    className={`h-fit sm:px-6 sm:py-2 px-4 py-1.5 border rounded-md transition-colors shadow-sm ${selectedItem === null
                        ? 'bg-blue-500 text-white border-blue-700'
                        : 'bg-blue-200 hover:bg-blue-300 border-blue-300'
                        }`}
                >
                    {textDoNothing}
                </button>
            )}
        </div>
    );
}
