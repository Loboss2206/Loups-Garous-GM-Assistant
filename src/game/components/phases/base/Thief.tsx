import { useEffect, useState } from 'react';
import { useOptionsDefinitions } from '../../../../constants';
import { useTextes } from '../../../../TextContext';
import { Player } from '../../../types/Player';
import { ThiefProps } from '../../../types/props/phases/ThiefProps';
import { Role } from '../../../types/Role';
import { getAlivePlayers, getRoleName } from '../../../utils/players';
import { get2CardsForThief } from '../../../utils/roles';
import ChoiceDisplay from '../../UI/ChoiceDisplay';
import ValidateButton from '../../UI/ValidateButton';

import {
    OPTION_THIEF_CHANGE_EVERY_NIGHT_ID,
    THIEF_ID,
    VILLAGER_ID,
    WEREWOLF_ID,
    useRolesDefinitions
} from '../../../../constants';

export default function Thief({ players, setPlayers, rolesPool, setRolesPool, addEvent, nextPhase, options }: ThiefProps) {
    const { textes } = useTextes();
    const ROLES_DEFINITIONS = useRolesDefinitions();
    const OPTIONS_DEFINITIONS = useOptionsDefinitions();

    const thiefChangeEveryNight = (options.find(o => o.id === OPTION_THIEF_CHANGE_EVERY_NIGHT_ID) ?? OPTIONS_DEFINITIONS.find(o => o.id === OPTION_THIEF_CHANGE_EVERY_NIGHT_ID))?.enabled;

    const [selectedCard, setSelectedCard] = useState<Role>();

    const [cardsForChoice] = useState(() => {
        const cards = get2CardsForThief(rolesPool);

        return cards.map((card, i) => ({
            ...card,
            cardId: `${card.id}-${i}-${crypto.randomUUID()}`
        }));
    });

    const [selectedPlayer, setSelectedPlayer] = useState<Player>();

    useEffect(() => {
        setRolesPool(prevRoles =>
            prevRoles.filter(r => !cardsForChoice.some(c => c.id === r.id))
        );
    }, [cardsForChoice, setRolesPool]);

    function handleThiefChoice(choice) {
        if (thiefChangeEveryNight) {
            setSelectedPlayer(choice);
        } else {
            setSelectedCard(choice);
        }
    }

    function valid() {
        const thief = players.find(p => p.role === THIEF_ID);

        if (thief) {
            let messageEvent = '';
            let newRoleForThief: string = VILLAGER_ID;

            if (thiefChangeEveryNight) {
                if (selectedPlayer && selectedPlayer.role) {
                    newRoleForThief = selectedPlayer.role;
                    messageEvent = `${textes.thief.textEvent1} (${thief.name}) ${textes.thief.textEvent3} (${getRoleName(newRoleForThief, ROLES_DEFINITIONS)})`;
                }
            } else {
                if (!selectedCard) {
                    newRoleForThief = VILLAGER_ID;
                    messageEvent = `${textes.thief.textEvent1} (${thief.name}) ${textes.thief.textEvent2}`;
                } else {
                    newRoleForThief = selectedCard.id;
                    messageEvent = `${textes.thief.textEvent1} (${thief.name}) ${textes.thief.textEvent3} (${getRoleName(newRoleForThief, ROLES_DEFINITIONS)})`;
                }
            }

            setPlayers(prevPlayers => {
                return prevPlayers.map(p => {
                    if (p.id === thief.id) {
                        return { ...p, role: newRoleForThief };
                    }

                    if (thiefChangeEveryNight && selectedPlayer && p.id === selectedPlayer.id) {
                        return { ...p, role: THIEF_ID };
                    }

                    return p;
                });
            });

            addEvent(messageEvent);
            nextPhase();
        }
    }

    return (
        <div className='flex flex-col justify-center gap-2 sm:gap-4 max-w-4xl mx-auto p-4 sm:p-10 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{textes.thief.title}</h1>
            <p className='text-lg font-normal text-gray-700 italic'>
                {textes.thief.description}
            </p>

            <div className='h-fit flex flex-wrap justify-center items-end gap-3 sm:gap-6'>
                {thiefChangeEveryNight ? (
                    <ChoiceDisplay items={getAlivePlayers(players).filter(p => p.role !== THIEF_ID)} functionOnSelect={handleThiefChoice} selectedItem={selectedPlayer} displayDoNothingItem={false}></ChoiceDisplay>
                ) : (
                    <ChoiceDisplay items={cardsForChoice} functionOnSelect={handleThiefChoice} selectedItem={selectedCard} displayDoNothingItem={!(cardsForChoice[0].id === WEREWOLF_ID && cardsForChoice[1]?.id === WEREWOLF_ID)} textDoNothing={textes.thief.doNothing}></ChoiceDisplay>
                )}
            </div>

            <ValidateButton functionOnValid={valid} disabledExpression={thiefChangeEveryNight ? selectedPlayer === undefined : selectedCard === undefined} textButton={textes.common.validateButton}></ValidateButton>
        </div>
    );
}
