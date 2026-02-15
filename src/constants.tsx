import { Option } from './game/types/Option';
import { Phases } from './game/types/Phases';
import { Role } from './game/types/Role';
import { SpecialPhases } from './game/types/SpecialPhases';
import { useTextes } from './TextContext';

export const MAYOR_EMOJI = '⭐';
export const SKULL_EMOJI = '💀';
export const HEART_EMOJI = '❤️';
export const HEART_BROKEN_EMOJI = '💔';

export const VILLAGER_ID = 'villager';
export const WEREWOLF_ID = 'werewolf';
export const SEER_ID = 'seer';
export const WITCH_ID = 'witch';
export const HUNTER_ID = 'hunter';
export const CUPID_ID = 'cupid';
export const LITTLE_GIRL_ID = 'little_girl';
export const THIEF_ID = 'thief';

export const VILLAGE_TEAM = 'village';
export const WEREWOLVES_TEAM = 'werewolves';
export const OTHER_TEAM = 'other';

export const VILLAGE_TEAM_EMOJI = '🏡';
export const WEREWOLVES_TEAM_EMOJI = '🐺';
export const OTHER_TEAM_EMOJI = '🎭';

export const OPTION_VOTE_MAYOR_DEAD_ID = 'newVoteWhenMayorDead';
export const OPTION_WITCH_2_POTIONS_ID = 'witchCanUse2PotionSameNight';
export const OPTION_VILLAGE_VOTE_NOBODY_ID = 'villageCanVoteNobody';
export const OPTION_THIEF_CHANGE_EVERY_NIGHT_ID = 'thiefChangeEveryNight';

export const useRolesDefinitions = (): Role[] => {
    const { textes } = useTextes();

    return [
        { id: VILLAGER_ID, name: textes.villager.role_name, team: VILLAGE_TEAM, emoji: '👨‍🌾', max: 13 },
        { id: WEREWOLF_ID, name: textes.werewolves.role_name, team: WEREWOLVES_TEAM, emoji: '🐺', max: 4 },
        { id: SEER_ID, name: textes.seer.role_name, team: VILLAGE_TEAM, emoji: '🔮', max: 1 },
        { id: WITCH_ID, name: textes.witch.role_name, team: VILLAGE_TEAM, emoji: '🧪', max: 1 },
        { id: HUNTER_ID, name: textes.hunter.role_name, team: VILLAGE_TEAM, emoji: '🏹', max: 1 },
        { id: CUPID_ID, name: textes.cupid.role_name, team: VILLAGE_TEAM, emoji: '💘', max: 1 },
        { id: LITTLE_GIRL_ID, name: textes.little_girl.role_name, team: VILLAGE_TEAM, emoji: '👧', max: 1 },
        { id: THIEF_ID, name: textes.thief.role_name, team: OTHER_TEAM, emoji: '🃏', max: 1 }
    ];
};

export const useOptionsDefinitions = (): Option[] => {
    const { textes } = useTextes();

    return [
        { id: OPTION_VOTE_MAYOR_DEAD_ID, name: textes.common.optionsManager.newVoteWhenMayorDead.title, description: textes.common.optionsManager.newVoteWhenMayorDead.description, enabled: false },
        { id: OPTION_WITCH_2_POTIONS_ID, name: textes.common.optionsManager.witchCanUse2PotionSameNight.title, description: textes.common.optionsManager.witchCanUse2PotionSameNight.description, enabled: false },
        { id: OPTION_VILLAGE_VOTE_NOBODY_ID, name: textes.common.optionsManager.villageCanVoteNobody.title, description: textes.common.optionsManager.villageCanVoteNobody.description, enabled: true },
        { id: OPTION_THIEF_CHANGE_EVERY_NIGHT_ID, name: textes.common.optionsManager.thiefChangeEveryNight.title, description: textes.common.optionsManager.thiefChangeEveryNight.description, enabled: false },
    ]
};

export const availablePhases: Phases[] = Object.values(Phases);

export const phaseBackgrounds: Record<Phases | SpecialPhases, string> = {
    // Common phases
    [Phases.NIGHT]: 'from-indigo-900 via-purple-900 to-black',
    [Phases.LITTLE_DISCUSSION]: 'from-yellow-100 via-amber-100 to-yellow-200',
    [Phases.MAYOR]: 'from-yellow-100 via-amber-100 to-yellow-200',
    [Phases.DISCUSSION]: 'from-yellow-100 via-amber-100 to-yellow-200',
    [Phases.VOTE]: 'from-yellow-100 via-amber-100 to-yellow-200',

    // Winners
    [SpecialPhases.VILLAGE_WON]: 'from-blue-400 via-blue-500 to-blue-700',
    [SpecialPhases.WEREWOLVES_WON]: 'from-red-700 via-red-800 to-black',
    [SpecialPhases.LOVERS_WON]: 'from-pink-400 via-rose-500 to-red-600',
    [SpecialPhases.DRAW]: 'from-gray-500 via-gray-600 to-gray-800',

    // Reveal deaths
    [Phases.DAY_REVEAL]: 'from-yellow-100 via-amber-100 to-yellow-200',
    [Phases.VOTE_REVEAL]: 'from-yellow-100 via-amber-100 to-yellow-200',
    [SpecialPhases.HUNTER_REVEAL]: 'from-green-800 via-emerald-700 to-black',

    // Dead role special screens
    [SpecialPhases.DEAD_MAYOR]: 'from-yellow-100 via-amber-100 to-yellow-200',
    [SpecialPhases.DEAD_HUNTER]: 'from-green-800 via-emerald-700 to-black',

    // Base role phases
    [Phases.THIEF]: 'from-gray-800 via-slate-700 to-gray-900',
    [Phases.CUPID]: 'from-rose-300 via-pink-300 to-rose-200',
    [Phases.LOVERS]: 'from-pink-300 via-rose-300 to-pink-200',
    [Phases.SEER]: 'from-purple-600 via-indigo-500 to-blue-600',
    [Phases.WEREWOLVES]: 'from-red-900 via-red-800 to-black',
    [Phases.WITCH]: 'from-green-800 via-emerald-700 to-black',
};