import ChoiceDisplay from '../../UI/ChoiceDisplay';
import ValidateButton from '../../UI/ValidateButton';
import { Role } from '../../../types/Role';
import { ThiefProps } from '../../../types/props/phases/ThiefProps';
import { get2CardsForThief } from '../../../utils/roles';
import { getRoleName } from '../../../utils/players';
import { useEffect, useState } from 'react';
import { useTextes } from '../../../../TextContext';

import {
    THIEF_ID,
    VILLAGER_ID,
    WEREWOLF_ID,
    useRolesDefinitions
} from '../../../../constants';

export default function Thief({ players, setPlayers, rolesPool, setRolesPool, addEvent, nextPhase }: ThiefProps) {
    const { textes } = useTextes();
    const ROLES_DEFINITIONS = useRolesDefinitions();

    const [selectedCard, setSelectedCard] = useState<Role>();

    const [cardsForChoice] = useState(() => {
        const cards = get2CardsForThief(rolesPool);

        console.log('Thief cards for choice : ', cards);

        return cards.map((card, i) => ({
            ...card,
            cardId: `${card.id}-${i}-${crypto.randomUUID()}`
        }));
    });

    useEffect(() => {
        setRolesPool(prevRoles =>
            prevRoles.filter(r => !cardsForChoice.some(c => c.id === r.id))
        );
    }, [cardsForChoice, setRolesPool]);

    function handleThiefChoice(cardChoice) {
        setSelectedCard(cardChoice);
    }

    function valid() {
        let [thief] = players.filter(p => p.role === THIEF_ID);

        if (thief) {
            let messageEvent = '';
            let newRole: string;

            if (!selectedCard) {
                newRole = VILLAGER_ID;
                messageEvent = `${textes.thief.textEvent1} (${thief.name}) ${textes.thief.textEvent2}`;
            } else {
                newRole = selectedCard.id;
                messageEvent = `${textes.thief.textEvent1} (${thief.name}) ${textes.thief.textEvent3} (${getRoleName(thief.role, ROLES_DEFINITIONS)})`;
            }

            thief = { ...thief, role: newRole };

            setPlayers(prevPlayers =>
                prevPlayers.map(p =>
                    p.id === thief.id ? thief : p
                )
            );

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
                <ChoiceDisplay items={cardsForChoice} functionOnSelect={handleThiefChoice} selectedItem={selectedCard} displayDoNothingItem={!(cardsForChoice[0].id === WEREWOLF_ID && cardsForChoice[1]?.id === WEREWOLF_ID)} textDoNothing={textes.thief.doNothing}></ChoiceDisplay>
            </div>

            <ValidateButton functionOnValid={valid} disabledExpression={selectedCard === undefined} textButton={textes.common.validateButton}></ValidateButton>
        </div>
    );
}
