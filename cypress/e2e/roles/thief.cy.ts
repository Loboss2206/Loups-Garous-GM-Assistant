/// <reference types='cypress' />

import { configPage } from '../../support/pages/ConfigPage';
import { gamePage } from '../../support/pages/GamePage';

import {
    DAY_REVEAL_PHASE_TEXT,
    DISCUSSION_PHASE_TEXT,
    FIRST_DISCUSSION_PHASE_TEXT,
    GAME_END_VILLAGE_WINS_TEXT,
    GAME_END_WEREWOLVES_WIN_TEXT,
    MAYOR_ELECTION_PHASE_TEXT,
    NIGHT_PHASE_TEXT,
    THIEF_PHASE_TEXT,
    VOTE_PHASE_TEXT,
    VOTE_RESULT_PHASE_TEXT,
    WEREWOLVES_PHASE_TEXT,
    WITCH_PHASE_TEXT
} from '../../support/constants';

describe('Werewolves - thief in short games', () => {
    beforeEach(() => {
        cy.visit('/config');

        // Add 5 players
        configPage.addPlayer('John');
        configPage.addPlayer('Jack');
        configPage.addPlayer('Jim');
        configPage.addPlayer('Jonathan');
        configPage.addPlayer('Joseph');

        // The 5 players are present
        configPage.getPlayerByName('John').should('exist');
        configPage.getPlayerByName('Jack').should('exist');
        configPage.getPlayerByName('Jim').should('exist');
        configPage.getPlayerByName('Jonathan').should('exist');
        configPage.getPlayerByName('Joseph').should('exist');

        // Add roles to pool
        configPage.addRoleInPool('Loup-Garou');
        configPage.addRoleInPool('Loup-Garou');
        configPage.addRoleInPool('Sorcière');
        configPage.addRoleInPool('Voleur');
        configPage.addRoleInPool('Loup-Garou');
    });

    it('Thief role - steal a role at night between werewolf and witch and choose to become witch', () => {
        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'villager');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'werewolf');
        configPage.setRoleForPlayer('Joseph', 'thief');

        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();

        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Thief
        gamePage.assertPhaseNameIsGood(THIEF_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Loup-Garou');
        gamePage.assertItemIsInChoices('Sorcière');
        gamePage.assertItemIsInChoices('Ne rien faire (devenir Simple Villageois)');

        gamePage.chooseItemByName('Sorcière');
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Joseph');

        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Witch
        gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsNotInChoices('👨‍🌾 Jim');

        gamePage.witchDontSaveButton();
        gamePage.chooseItemByName('Jonathan');
        gamePage.nextPhaseButton().click();

        // Phase : Day reveal
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jonathan', 'Jim']);
        gamePage.nextPhaseButton().click();

        // Phase : Discussion
        gamePage.assertPhaseNameIsGood(FIRST_DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Mayor Election
        gamePage.assertPhaseNameIsGood(MAYOR_ELECTION_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsNotInChoices('Jim');
        gamePage.assertItemIsNotInChoices('Jonathan');

        gamePage.chooseItemByName('Joseph');
        gamePage.nextPhaseButton().click();

        // Phase : Discussion before vote
        gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Vote
        gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsNotInChoices('Jim');
        gamePage.assertItemIsNotInChoices('Jonathan');

        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Vote result
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Simple-Villageois)', '💀 Jonathan (Loup-Garou)', '💀 Jim (Simple-Villageois)', 'Joseph (Sorcière)']);
    });

    it('Thief role - steal a role at night between werewolf and witch and choose to become werewolf', () => {
        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'villager');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'werewolf');
        configPage.setRoleForPlayer('Joseph', 'thief');

        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();

        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Thief
        gamePage.assertPhaseNameIsGood(THIEF_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Loup-Garou');
        gamePage.assertItemIsInChoices('Sorcière');
        gamePage.assertItemIsInChoices('Ne rien faire (devenir Simple Villageois)');

        gamePage.chooseItemByName('Loup-Garou');
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Joseph');

        gamePage.werewolvesChooseNobody();
        gamePage.nextPhaseButton().click();

        // Phase : Day reveal
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect([]);
        gamePage.nextPhaseButton().click();

        // Game end
        gamePage.assertPhaseNameIsGood(GAME_END_WEREWOLVES_WIN_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John (Loup-Garou)', 'Jack (Simple-Villageois)', 'Jonathan (Loup-Garou)', 'Jim (Simple-Villageois)', 'Joseph (Loup-Garou)']);
    });

    it('Thief role - choose to become villager', () => {
        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'villager');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'werewolf');
        configPage.setRoleForPlayer('Joseph', 'thief');

        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();

        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Thief
        gamePage.assertPhaseNameIsGood(THIEF_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Loup-Garou');
        gamePage.assertItemIsInChoices('Sorcière');
        gamePage.assertItemIsInChoices('Ne rien faire (devenir Simple Villageois)');

        gamePage.chooseItemByName('Ne rien faire (devenir Simple Villageois)');
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Joseph');

        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Day reveal
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect([]);
        gamePage.nextPhaseButton().click();

        // Game end
        gamePage.assertPhaseNameIsGood(GAME_END_WEREWOLVES_WIN_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John (Loup-Garou)', 'Jack (Simple-Villageois)', 'Jonathan (Loup-Garou)', '💀 Jim (Simple-Villageois)', 'Joseph (Simple-Villageois)']);
    });

    it('Thief role - 2 werewolves in choices, forced to take werewolf', () => {
        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'villager');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'witch');
        configPage.setRoleForPlayer('Joseph', 'thief');

        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();

        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Thief
        gamePage.assertPhaseNameIsGood(THIEF_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Loup-Garou');
        gamePage.assertItemIsInChoices('Loup-Garou');
        gamePage.assertItemIsNotInChoices('Ne rien faire (devenir Simple Villageois)');

        gamePage.chooseItemByName('Loup-Garou');
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Joseph');

        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Witch
        gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('👨‍🌾 Jim');

        gamePage.witchDontSaveButton();
        gamePage.chooseItemByName('Jonathan');
        gamePage.nextPhaseButton().click();

        // Phase : Day reveal
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jonathan', 'Jim']);
        gamePage.nextPhaseButton().click();

        // Game end
        gamePage.assertPhaseNameIsGood(GAME_END_WEREWOLVES_WIN_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John (Loup-Garou)', 'Jack (Simple-Villageois)', '💀 Jonathan (Sorcière)', '💀 Jim (Simple-Villageois)', 'Joseph (Loup-Garou)']);
    });

    it('Thief role - thief variant, should have a new thief choice and all regular phases', () => {
        // Add thief variant option
        configPage.changeOption(4, true);

        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'villager');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'werewolf');
        configPage.setRoleForPlayer('Joseph', 'thief');

        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();

        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Thief
        gamePage.assertPhaseNameIsGood(THIEF_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsNotInChoices('Joseph');

        // John is the new thief and joseph becomes werewolf
        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.assertItemIsInChoices('🃏 (Voleur) John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Joseph');

        gamePage.werewolvesChooseNobody();
        gamePage.nextPhaseButton().click();

        // Phase : Day reveal
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect([]);
        gamePage.nextPhaseButton().click();

        // Phase : Discussion
        gamePage.assertPhaseNameIsGood(FIRST_DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Mayor Election
        gamePage.assertPhaseNameIsGood(MAYOR_ELECTION_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');

        gamePage.chooseItemByName('Joseph');
        gamePage.nextPhaseButton().click();

        // Phase : Discussion before vote
        gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Vote
        gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');

        gamePage.chooseItemByName('Jonathan');
        gamePage.nextPhaseButton().click();

        // Phase : Vote result
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jonathan']);
        gamePage.nextPhaseButton().click();

        // Night 2
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Thief
        gamePage.assertPhaseNameIsGood(THIEF_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsNotInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('John');

        // Jack is the new thief and john becomes villager
        gamePage.chooseItemByName('Jack');
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('🃏 (Voleur) Jack');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsNotInChoices('Jonathan');

        gamePage.werewolvesChooseNobody();
        gamePage.nextPhaseButton().click();

        // Phase : Day reveal
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect([]);
        gamePage.nextPhaseButton().click();

        // Discussion
        gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Vote 
        gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsNotInChoices('Jonathan');

        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Vote result
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Night 3
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Thief
        gamePage.assertPhaseNameIsGood(THIEF_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsNotInChoices('John');
        gamePage.assertItemIsNotInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('Jack');

        // Jim is the new thief and jack becomes villager
        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('🃏 (Voleur) Jim');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsNotInChoices('John');
        gamePage.assertItemIsNotInChoices('Jonathan');

        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Day reveal
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jim']);
        gamePage.nextPhaseButton().click();

        // Game end
        gamePage.assertPhaseNameIsGood(GAME_END_WEREWOLVES_WIN_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Simple-Villageois)', 'Jack (Simple-Villageois)', '💀 Jonathan (Loup-Garou)', '💀 Jim (Voleur)', 'Joseph (Loup-Garou)']);
    });

    it('Thief role - thief variant with option to change every night but thief dies before night 2, should not have thief phase on night 2', () => {
        // Add thief variant option
        configPage.changeOption(4, true);

        configPage.addRoleInPool('Simple-Villageois');

        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'villager');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'villager');
        configPage.setRoleForPlayer('Joseph', 'thief');

        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();

        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Thief
        gamePage.assertPhaseNameIsGood(THIEF_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsNotInChoices('Joseph');

        // John is the new thief and joseph becomes werewolf
        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.assertItemIsInChoices('🃏 (Voleur) John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Joseph');

        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Day reveal
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Discussion
        gamePage.assertPhaseNameIsGood(FIRST_DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Mayor Election
        gamePage.assertPhaseNameIsGood(MAYOR_ELECTION_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('John');

        gamePage.chooseItemByName('Joseph');
        gamePage.nextPhaseButton().click();

        // Phase : Discussion before vote
        gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Vote
        gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('John');

        gamePage.chooseItemByName('Jack');
        gamePage.nextPhaseButton().click();

        // Phase : Vote result
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jack']);
        gamePage.nextPhaseButton().click();

        // Night 2
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Should not have thief phase

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Joseph');
        gamePage.assertItemIsNotInChoices('John');
        gamePage.assertItemIsNotInChoices('Jack');

        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Day reveal
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jim']);
        gamePage.nextPhaseButton().click();

        // Game end
        gamePage.assertPhaseNameIsGood(GAME_END_WEREWOLVES_WIN_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Voleur)', '💀 Jack (Simple-Villageois)', 'Jonathan (Simple-Villageois)', '💀 Jim (Simple-Villageois)', 'Joseph (Loup-Garou)']);
    });
});