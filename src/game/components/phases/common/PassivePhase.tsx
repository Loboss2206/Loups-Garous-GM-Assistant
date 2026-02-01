import ValidateButton from '../../UI/ValidateButton';
import { getPlayerDisplay } from '../../../utils/players';
import { useRolesDefinitions } from '../../../../constants';

import {
    PassivePhaseProps
} from '../../../types/props/phases/PassivePhaseProps';

export default function PassivePhase({ idPhase, players, currentPhaseDead, nextPhase, title, description, noDeathsMessage, textButton }: PassivePhaseProps) {
    const ROLES_DEFINITIONS = useRolesDefinitions();

    return (
        <div className='flex flex-col justify-center gap-2 sm:gap-4 max-w-4xl mx-auto p-4 sm:p-10 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{title}</h1>
            <p className='text-lg font-normal text-gray-700 italic'>
                {description}
            </p>

            {(idPhase.includes('reveal')) && (currentPhaseDead?.length === 0 ? (
                <p className='text-gray-500 italic'>{noDeathsMessage}</p>
            ) : (
                <ul className='mt-4 space-y-2'>
                    {currentPhaseDead?.map((player) => (
                        <li
                            key={player.name}
                            className='bg-red-100 border border-red-300 rounded-md px-4 py-2'
                        >
                            {getPlayerDisplay(player, ROLES_DEFINITIONS, false, true, player.lover)}
                        </li>
                    ))}
                </ul>
            ))}

            {(idPhase.includes('won') || idPhase.includes('draw')) && (
                <ul className='mt-4 space-y-2'>
                    {players?.map((player) => (
                        <li
                            key={player.name}
                            className='bg-red-100 border border-red-300 rounded-md px-4 py-2'
                        >
                            {getPlayerDisplay(player, ROLES_DEFINITIONS, false, !player.alive, player.lover)}
                        </li>
                    ))}
                </ul>
            )}

            <ValidateButton functionOnValid={nextPhase} disabledExpression={false} textButton={textButton}></ValidateButton>
        </div>
    );
}
