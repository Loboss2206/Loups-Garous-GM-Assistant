import { useState } from 'react';
import { SEER_ID, useRolesDefinitions } from '../../../../constants';
import { useTextes } from '../../../../TextContext';
import { Player } from '../../../types/Player';
import { getAlivePlayers, getPlayerDisplay } from '../../../utils/players';
import ChoiceDisplay from '../../UI/ChoiceDisplay';
import ValidateButton from '../../UI/ValidateButton';

import {
    NeedPlayersProps
} from '../../../types/props/phases/NeedPlayersProps';

export default function Seer({ players, addEvent, nextPhase }: NeedPlayersProps) {
    const { textes } = useTextes();
    const ROLES_DEFINITIONS = useRolesDefinitions();

    const [selectedPlayer, setSelectedPlayer] = useState<Player>();

    function handleSeerChoice(player) {
        setSelectedPlayer(player);
    }

    function valid() {
        const [seer] = players.filter(p => p.role === SEER_ID);

        if (seer) {
            const seen = players.find(p => selectedPlayer === p);

            if (!seen) {
                addEvent(`${textes.seer.textEvent1} ${getPlayerDisplay(seer, ROLES_DEFINITIONS, true)} ${textes.seer.textEvent2}.`);
            } else {
                addEvent(`${textes.seer.textEvent1} ${getPlayerDisplay(seer, ROLES_DEFINITIONS, true)} ${textes.seer.textEvent3} ${getPlayerDisplay(seen, ROLES_DEFINITIONS, false)}.`);
            }
            nextPhase();
        }
    }


    return (
        <div className='flex flex-col justify-center gap-2 sm:gap-4 max-w-4xl mx-auto p-4 sm:p-10 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{textes.seer.title}</h1>
            <p className='text-lg font-normal text-gray-700 italic'>
                {textes.seer.description}
            </p>

            <ChoiceDisplay items={getAlivePlayers(players)} functionOnSelect={handleSeerChoice} selectedItem={selectedPlayer} displayDoNothingItem={true} textDoNothing={textes.seer.doNothing}></ChoiceDisplay>

            <ValidateButton functionOnValid={valid} disabledExpression={selectedPlayer === undefined} textButton={textes.common.validateButton}></ValidateButton>
        </div>
    );
}
