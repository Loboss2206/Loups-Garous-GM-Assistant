import { useEffect, useState } from 'react';
import { useTextes } from '../../../../TextContext';
import { Player } from '../../../types/Player';
import { WitchProps } from '../../../types/props/phases/WitchProps';
import ChoiceDisplay from '../../UI/ChoiceDisplay';
import ValidateButton from '../../UI/ValidateButton';

import {
    OPTION_WITCH_2_POTIONS_ID,
    WITCH_ID,
    useOptionsDefinitions,
    useRolesDefinitions
} from '../../../../constants';

import {
    getAlivePlayers,
    getPlayerDisplay,
    killPlayer,
    revivePlayer
} from '../../../utils/players';

export default function Witch({ players, setPlayers, addEvent, currentPhaseDead, setCurrentPhaseDead, nextPhase, canUseAbility, UseAbility, options }: WitchProps) {
    const { textes } = useTextes();
    const OPTIONS_DEFINITIONS = useOptionsDefinitions();
    const ROLES_DEFINITIONS = useRolesDefinitions();

    const [healChoice, setHealChoice] = useState('');
    const [killTarget, setKillTarget] = useState<Player>();

    const wolfVictim = currentPhaseDead.length > 0 ? currentPhaseDead[0] : null;
    const canUse2PotionsSameNight = (options.find(o => o.id === OPTION_WITCH_2_POTIONS_ID) ?? OPTIONS_DEFINITIONS.find(o => o.id === OPTION_WITCH_2_POTIONS_ID))?.enabled;

    function needToDisableButton() {
        const wolfVictimExists = wolfVictim !== null && wolfVictim !== undefined;

        const chooseNobodyForPoison = killTarget === undefined;
        const dontChooseToPoison = killTarget === null;
        const chooseToNotHeal = healChoice === 'none';
        const dontChooseToHeal = healChoice === '';

        const healPotionUsable = canUseAbility(WITCH_ID, 'heal') && wolfVictimExists;
        const poisonPotionUsable = canUseAbility(WITCH_ID, 'poison');

        if (canUse2PotionsSameNight) {
            const noHealChosen = healPotionUsable && dontChooseToHeal;
            const noPoisonChosen = poisonPotionUsable && chooseNobodyForPoison;

            return noHealChosen || noPoisonChosen;
        } else {
            const healUsableAndNoChoice = healPotionUsable && dontChooseToHeal;
            const poisonNotChosen = dontChooseToPoison || chooseNobodyForPoison;

            const poisonUsableAndNoChoice = poisonPotionUsable && chooseNobodyForPoison;
            const healNotChosen = chooseToNotHeal || dontChooseToHeal;

            return (healUsableAndNoChoice && poisonNotChosen) || (poisonUsableAndNoChoice && healNotChosen);
        }
    }

    useEffect(() => {
        if (!canUse2PotionsSameNight && healChoice === 'save') setKillTarget(undefined);
    }, [healChoice, canUse2PotionsSameNight]);

    useEffect(() => {
        if (!canUse2PotionsSameNight && killTarget) setHealChoice('');
    }, [killTarget, canUse2PotionsSameNight]);

    function handleWitchChoice(player) {
        setKillTarget(player);
    }

    function valid() {
        let newDeadList = currentPhaseDead;
        const [witch] = players.filter(p => p.role === WITCH_ID);

        if (healChoice === 'save' && wolfVictim) {
            UseAbility(WITCH_ID, 'heal');
            newDeadList = revivePlayer(setPlayers, newDeadList, wolfVictim);

            if (newDeadList) {
                addEvent(`${textes.witch.textEvent1} ${getPlayerDisplay(witch, ROLES_DEFINITIONS, true)} ${textes.witch.textEvent2} ${getPlayerDisplay(wolfVictim, ROLES_DEFINITIONS, false)}.`);
            }
        }

        if (killTarget) {
            UseAbility(WITCH_ID, 'poison');
            newDeadList = killPlayer(setPlayers, newDeadList, killTarget);

            if (newDeadList) {
                addEvent(`${textes.witch.textEvent1} ${getPlayerDisplay(witch, ROLES_DEFINITIONS, true)} ${textes.witch.textEvent3} ${getPlayerDisplay(killTarget, ROLES_DEFINITIONS, false)}.`);
            }
        }

        setCurrentPhaseDead(newDeadList);

        nextPhase();
    }

    return (
        <div className='flex flex-col justify-center gap-4 max-w-4xl mx-auto p-6 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{textes.witch.title}</h1>
            <p className='text-lg italic text-gray-700'>
                {textes.witch.description}
            </p>

            <h2 className='text-xl font-semibold text-green-700 mt-4'>{textes.witch.healPotion}</h2>
            {wolfVictim ? (
                canUseAbility(WITCH_ID, 'heal') ? (
                    canUse2PotionsSameNight || !killTarget ? (
                        <div className='flex flex-wrap justify-center gap-3' >
                            <button
                                type='button'
                                aria-pressed={healChoice === 'save'}
                                onClick={() => setHealChoice('save')}
                                className={`sm:px-6 sm:py-2 px-4 py-1.5 border rounded-md transition-colors shadow-sm
                            ${healChoice === 'save'
                                        ? 'bg-green-500 text-white border-green-700'
                                        : 'bg-green-200 hover:bg-green-300 border-green-300'
                                    }`}
                            >
                                {textes.witch.save} {wolfVictim.name}
                            </button>
                            <button
                                type='button'
                                aria-pressed={healChoice === 'none'}
                                onClick={() => setHealChoice('none')}
                                className={`sm:px-6 sm:py-2 px-4 py-1.5 border rounded-md transition-colors shadow-sm
                            ${healChoice === 'none'
                                        ? 'bg-gray-500 text-white border-gray-700'
                                        : 'bg-gray-200 hover:bg-gray-300 border-gray-300'
                                    }`}
                            >
                                {textes.witch.dontSave} {wolfVictim.name}
                            </button>
                        </div>
                    ) : (
                        <p className='text-gray-500 italic'>{textes.witch.onePotionPerNight}</p>
                    )
                ) : (
                    <p className='text-gray-500 italic'>{textes.witch.noHealPotion}</p>
                )
            ) : (
                <p className='text-gray-500 italic'>{textes.witch.nobodyToSave}</p>
            )}

            {/* Death Potion */}
            <h2 className='text-xl font-semibold text-red-700 mt-6 -mb-3 sm:-mb-6'>{textes.witch.poisonPotion}</h2>
            {canUseAbility(WITCH_ID, 'poison') ? (
                canUse2PotionsSameNight || healChoice !== 'save' ? (
                    <ChoiceDisplay items={getAlivePlayers(players)} functionOnSelect={handleWitchChoice} selectedItem={killTarget} displayDoNothingItem={true} textDoNothing={textes.witch.doNothing}></ChoiceDisplay>
                ) : (<p className='text-gray-500 italic mt-3 sm:mt-6'>{textes.witch.onePotionPerNight}</p>)
            ) : (<p className='text-gray-500 italic mt-3 sm:mt-6'>{textes.witch.noPoisonPotion}</p>)}

            <ValidateButton
                functionOnValid={valid}
                disabledExpression={
                    needToDisableButton()
                }
                textButton={canUseAbility(WITCH_ID, 'heal') || canUseAbility(WITCH_ID, 'poison') ? textes.common.validateButton : textes.common.nextButton}
            />
        </div >
    );
}
