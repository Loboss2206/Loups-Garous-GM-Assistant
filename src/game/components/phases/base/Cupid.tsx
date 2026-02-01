import ChoiceDisplay from '../../UI/ChoiceDisplay';
import ValidateButton from '../../UI/ValidateButton';
import { CUPID_ID, useRolesDefinitions } from '../../../../constants';
import { Player } from '../../../types/Player';
import { getAlivePlayers, getPlayerDisplay } from '../../../utils/players';
import { useState } from 'react';
import { useTextes } from '../../../../TextContext';

import {
    NeedToModifyPlayersProps
} from '../../../types/props/phases/NeedToModifyPlayersProps';

export default function Cupidon({ players, setPlayers, addEvent, nextPhase }: NeedToModifyPlayersProps) {
    const { textes } = useTextes();
    const ROLES_DEFINITIONS = useRolesDefinitions();

    const [selectedPlayers, setSelectedPlayers] = useState<Player[]>([]);

    function handleCupidChoice(player) {
        setSelectedPlayers((prev) => {
            if (prev.includes(player)) {
                return prev.filter((p) => p !== player);
            }
            if (prev.length < 2) {
                return [...prev, player];
            }
            return prev;
        });
    }

    function valid() {
        const [cupid] = players.filter(p => p.role === CUPID_ID);

        if (cupid && selectedPlayers.length === 2) {
            setPlayers(prevPlayers =>
                prevPlayers.map(p =>
                    selectedPlayers.some(sp => sp.id === p.id)
                        ? { ...p, lover: true }
                        : p
                )
            );

            addEvent(
                `${getPlayerDisplay(cupid, ROLES_DEFINITIONS, true)} ${textes.cupid.textEvent1} ` +
                `${getPlayerDisplay(selectedPlayers[0], ROLES_DEFINITIONS, false)} et ${getPlayerDisplay(selectedPlayers[1], ROLES_DEFINITIONS, false)}`
            );

            nextPhase();
        }
    }


    return (
        <div className='flex flex-col justify-center gap-2 sm:gap-4 max-w-4xl mx-auto p-4 sm:p-10 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{textes.cupid.title}</h1>
            <p className='text-lg font-normal text-gray-700 italic'>
                {textes.cupid.description}
            </p>

            <ChoiceDisplay items={getAlivePlayers(players)} functionOnSelect={handleCupidChoice} selectedItem={selectedPlayers}></ChoiceDisplay>

            <ValidateButton functionOnValid={valid} disabledExpression={selectedPlayers.length !== 2} textButton={textes.common.validateButton}></ValidateButton>
        </div>
    );
}
