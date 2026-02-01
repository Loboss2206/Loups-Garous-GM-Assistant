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
        gamePage.assertPhaseNameIsGood('Le Voleur entre en scène');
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
        gamePage.assertPhaseNameIsGood('Le Voleur entre en scène');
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
        gamePage.assertPhaseNameIsGood('Le Voleur entre en scène');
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
        gamePage.assertPhaseNameIsGood('Le Voleur entre en scène');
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
});