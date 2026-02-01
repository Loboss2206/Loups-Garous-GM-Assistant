import ChoiceDisplay from '../../UI/ChoiceDisplay';
import ValidateButton from '../../UI/ValidateButton';
import { Player } from '../../../types/Player';
import { VoteProps } from '../../../types/props/phases/VoteProps';
import { useState } from 'react';
import { useTextes } from '../../../../TextContext';

import {
    OPTION_VILLAGE_VOTE_NOBODY_ID,
    useOptionsDefinitions,
    useRolesDefinitions
} from '../../../../constants';

import {
    getAlivePlayers,
    getPlayerDisplay,
    killPlayer
} from '../../../utils/players';

export default function Vote({ players, setPlayers, addEvent, setCurrentPhaseDead, nextPhase, options }: VoteProps) {
    const { textes } = useTextes();
    const OPTIONS_DEFINITIONS = useOptionsDefinitions();
    const ROLES_DEFINITIONS = useRolesDefinitions();

    const [selectedPlayer, setSelectedPlayer] = useState<Player>();

    const canVoteNobody = (options.find(o => o.id === OPTION_VILLAGE_VOTE_NOBODY_ID) ?? OPTIONS_DEFINITIONS.find(o => o.id === OPTION_VILLAGE_VOTE_NOBODY_ID))?.enabled;

    function handleVillageChoice(player) {
        setSelectedPlayer(player);
    }

    function valid() {
        if (!selectedPlayer) {
            addEvent(`${textes.vote.textEvent1}.`);
        } else {
            const newDeadList = killPlayer(setPlayers, [], selectedPlayer);

            if (newDeadList) {
                setCurrentPhaseDead(newDeadList);
                addEvent(`${textes.vote.textEvent2} ${getPlayerDisplay(selectedPlayer, ROLES_DEFINITIONS, true)}.`);
            } else {
                addEvent(`${textes.vote.textEvent1}.`);
            }
        }
        nextPhase();
    }

    return (
        <div className='flex flex-col justify-center gap-2 sm:gap-4 max-w-4xl mx-auto p-4 sm:p-10 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{textes.vote.title}</h1>
            <p className='text-lg font-normal text-gray-700 italic'>
                {textes.vote.description}
            </p>

            <ChoiceDisplay items={getAlivePlayers(players)} functionOnSelect={handleVillageChoice} selectedItem={selectedPlayer} displayDoNothingItem={canVoteNobody} textDoNothing={textes.vote.doNothing}></ChoiceDisplay>

            <ValidateButton functionOnValid={valid} disabledExpression={selectedPlayer === undefined} textButton={textes.common.validateButton}></ValidateButton>
        </div>
    );
}
