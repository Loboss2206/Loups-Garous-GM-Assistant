import ChoiceDisplay from '../../UI/ChoiceDisplay';
import ValidateButton from '../../UI/ValidateButton';
import { NeedToKillProps } from '../../../types/props/phases/NeedToKillProps';
import { Player } from '../../../types/Player';
import { useRolesDefinitions } from '../../../../constants';
import { useState } from 'react';
import { useTextes } from '../../../../TextContext';

import {
    getAlivePlayers,
    getPlayerDisplay,
    killPlayer
} from '../../../utils/players';

export default function Hunter({ players, setPlayers, addEvent, setCurrentPhaseDead, nextPhase }: NeedToKillProps) {
    const { textes } = useTextes();
    const ROLES_DEFINITIONS = useRolesDefinitions();

    const [selectedPlayer, setSelectedPlayer] = useState<Player>();

    function handleHunterChoice(player) {
        setSelectedPlayer(player);
    }

    function valid() {
        if (!selectedPlayer) return;

        const newDeadList = killPlayer(setPlayers, [], selectedPlayer);

        if (newDeadList) {
            setCurrentPhaseDead(newDeadList);
            addEvent(`${textes.hunter.textEvent1} ${getPlayerDisplay(selectedPlayer, ROLES_DEFINITIONS, false)} ${textes.hunter.textEvent2}`);
        }

        nextPhase();
    }


    return (
        <div className='flex flex-col justify-center gap-2 sm:gap-4 max-w-4xl mx-auto p-4 sm:p-10 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{textes.hunter.title}</h1>
            <p className='text-lg font-normal text-gray-700 italic'>
                {textes.hunter.description}
            </p>

            <ChoiceDisplay items={getAlivePlayers(players)} functionOnSelect={handleHunterChoice} selectedItem={selectedPlayer}></ChoiceDisplay>

            <ValidateButton functionOnValid={valid} disabledExpression={selectedPlayer === undefined} textButton={textes.common.validateButton}></ValidateButton>
        </div>
    );
}
