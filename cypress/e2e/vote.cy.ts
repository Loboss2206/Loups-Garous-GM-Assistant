/// <reference types='cypress' />

import { configPage } from '../support/pages/ConfigPage';
import { gamePage } from '../support/pages/GamePage';

import {
    DAY_REVEAL_PHASE_TEXT,
    DISCUSSION_PHASE_TEXT,
    FIRST_DISCUSSION_PHASE_TEXT,
    GAME_END_VILLAGE_WINS_TEXT,
    MAYOR_ELECTION_PHASE_TEXT,
    NIGHT_PHASE_TEXT,
    VOTE_PHASE_TEXT,
    VOTE_RESULT_PHASE_TEXT,
    WEREWOLVES_PHASE_TEXT
} from '../support/constants';

describe('Werewolves - village can either vote or choose nobody depending on the configuration', () => {
    beforeEach(() => {
        cy.visit('/config');

        // Add 4 players
        configPage.addPlayer('John');
        configPage.addPlayer('Jack');
        configPage.addPlayer('Jim');
        configPage.addPlayer('Jonathan');

        // The 4 players are present
        configPage.getPlayerByName('John').should('exist');
        configPage.getPlayerByName('Jack').should('exist');
        configPage.getPlayerByName('Jim').should('exist');
        configPage.getPlayerByName('Jonathan').should('exist');

        // Add roles to pool
        configPage.addRoleInPool('Simple-Villageois');
        configPage.addRoleInPool('Loup-Garou');
        configPage.addRoleInPool('Simple-Villageois');
        configPage.addRoleInPool('Simple-Villageois');

        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'villager');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'villager');
    });

    it('Village vote - village can choose nobody when option is enabled', () => {
        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();

        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.chooseItemByName('Jack');
        gamePage.nextPhaseButton().click();

        // Phase : Day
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
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('Jack');

        gamePage.chooseItemByName('Jonathan');
        gamePage.nextPhaseButton().click();

        // Phase : Discussion before vote
        gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Vote
        gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('Jack');
        gamePage.assertItemIsInChoices('Ne voter personne');

        gamePage.chooseItemByName('John'); // Mayor dies
        gamePage.nextPhaseButton().click();

        // Phase : Vote Result
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', '💀 Jack (Simple-Villageois)', 'Jonathan (Simple-Villageois)', 'Jim (Simple-Villageois)']);
    });

    it('Village vote - village can choose nobody when option is enabled', () => {
        // Disable option 'Village can vote nobody'
        configPage.changeOption(3, false);

        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();

        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.chooseItemByName('Jack');
        gamePage.nextPhaseButton().click();

        // Phase : Day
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
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('Jack');

        gamePage.chooseItemByName('Jonathan');
        gamePage.nextPhaseButton().click();

        // Phase : Discussion before vote
        gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Vote
        gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('Jack');
        gamePage.assertItemIsNotInChoices('Ne voter personne');

        gamePage.chooseItemByName('John'); // Mayor dies
        gamePage.nextPhaseButton().click();

        // Phase : Vote Result
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', '💀 Jack (Simple-Villageois)', 'Jonathan (Simple-Villageois)', 'Jim (Simple-Villageois)']);
    });
});