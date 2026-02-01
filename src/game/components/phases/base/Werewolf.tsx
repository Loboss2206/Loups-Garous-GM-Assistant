import ChoiceDisplay from '../../UI/ChoiceDisplay';
import ValidateButton from '../../UI/ValidateButton';
import { Player } from '../../../types/Player';
import { useRolesDefinitions } from '../../../../constants';
import { useState } from 'react';
import { useTextes } from '../../../../TextContext';

import {
    getAlivePlayers,
    getPlayerDisplay,
    killPlayer
} from '../../../utils/players';

import {
    NeedToHavePreviousDeadProps
} from '../../../types/props/phases/NeedToHavePreviousDeadProps';

export default function Werewolf({ players, setPlayers, addEvent, currentPhaseDead, setCurrentPhaseDead, nextPhase }: NeedToHavePreviousDeadProps) {
    const { textes } = useTextes();
    const ROLES_DEFINITIONS = useRolesDefinitions();

    const [selectedPlayer, setSelectedPlayer] = useState<Player>();

    function handleWerewolvesChoice(player) {
        setSelectedPlayer(player);
    }

    function valid() {
        if (!selectedPlayer) {
            addEvent(`${textes.werewolves.textEvent2}.`);
        } else {
            const newDeadList = killPlayer(setPlayers, currentPhaseDead, selectedPlayer);

            if (newDeadList) {
                setCurrentPhaseDead(newDeadList);
                addEvent(`${textes.werewolves.textEvent1} ${getPlayerDisplay(selectedPlayer, ROLES_DEFINITIONS, true)}.`);
            } else {
                addEvent(`${textes.werewolves.textEvent2}.`);
            }
        }
        nextPhase();
    }

    return (
        <div className='flex flex-col justify-center gap-2 sm:gap-4 max-w-4xl mx-auto p-4 sm:p-10 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{textes.werewolves.title}</h1>
            <p className='text-lg font-normal text-gray-700 italic'>
                {textes.werewolves.description}
            </p>

            <ChoiceDisplay items={getAlivePlayers(players)} functionOnSelect={handleWerewolvesChoice} selectedItem={selectedPlayer} displayDoNothingItem={true} textDoNothing={textes.werewolves.doNothing}></ChoiceDisplay>

            <ValidateButton functionOnValid={valid} disabledExpression={selectedPlayer === undefined} textButton={textes.common.validateButton}></ValidateButton>
        </div>
    );
}
