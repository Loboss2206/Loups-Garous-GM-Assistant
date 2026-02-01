import ChoiceDisplay from '../../UI/ChoiceDisplay';
import ValidateButton from '../../UI/ValidateButton';
import { MayorProps } from '../../../types/props/phases/MayorProps';
import { Player } from '../../../types/Player';
import { getAlivePlayers, getPlayerDisplay } from '../../../utils/players';
import { useRolesDefinitions } from '../../../../constants';
import { useState } from 'react';
import { useTextes } from '../../../../TextContext';

export default function Mayor({ players, addEvent, setMayor, nextPhase, title, description }: MayorProps) {
    const { textes } = useTextes();
    const ROLES_DEFINITIONS = useRolesDefinitions();

    const [selectedPlayer, setSelectedPlayer] = useState<Player>();

    function handleMayorChoice(player) {
        setSelectedPlayer(player);
    }

    function valid() {
        if (!selectedPlayer) return;

        setMayor(selectedPlayer);
        addEvent(`${textes.mayor.textEvent1} ${getPlayerDisplay(selectedPlayer, ROLES_DEFINITIONS, false)}.`);
        nextPhase();
    }

    return (
        <div className='flex flex-col justify-center gap-2 sm:gap-4 max-w-4xl mx-auto p-4 sm:p-10 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{title}</h1>
            <p className='text-lg font-normal text-gray-700 italic'>
                {description}
            </p>

            <ChoiceDisplay items={getAlivePlayers(players)} functionOnSelect={handleMayorChoice} selectedItem={selectedPlayer}></ChoiceDisplay>

            <ValidateButton functionOnValid={valid} disabledExpression={selectedPlayer === undefined} textButton={textes.common.validateButton}></ValidateButton>
        </div>
    );
}
