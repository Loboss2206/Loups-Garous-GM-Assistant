/// <reference types='cypress' />

import { configPage } from '../support/pages/ConfigPage';
import { gamePage } from '../support/pages/GamePage';

import {
    DAY_REVEAL_PHASE_TEXT,
    DISCUSSION_PHASE_TEXT,
    FIRST_DISCUSSION_PHASE_TEXT,
    GAME_END_VILLAGE_WINS_TEXT,
    MAYOR_DEAD_NO_VOTE_PHASE_TEXT,
    MAYOR_DEAD_VOTE_PHASE_TEXT,
    MAYOR_ELECTION_PHASE_TEXT,
    NIGHT_PHASE_TEXT,
    VOTE_MAYOR_DEAD_OPTION_INDEX,
    VOTE_PHASE_TEXT,
    VOTE_RESULT_PHASE_TEXT,
    WEREWOLVES_PHASE_TEXT
} from '../support/constants';

it('Werewolves - initial mayor election is only on day 1', () => {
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
    gamePage.assertListOfItemsIsCorrect(['Jack']);
    gamePage.nextPhaseButton().click();

    // Phase : Discussion
    gamePage.assertPhaseNameIsGood(FIRST_DISCUSSION_PHASE_TEXT);
    gamePage.assertChronometerIsPresent();
    gamePage.chronometerNextPhaseButton().click();

    // Should have mayor election phase on day 1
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

    gamePage.villageChooseNobody();
    gamePage.nextPhaseButton().click();

    // Phase : Vote Result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect([]);
    gamePage.nextPhaseButton().click();

    // Phase : Night 2
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.werewolvesChooseNobody();
    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect([]);
    gamePage.nextPhaseButton().click();

    // Should not have mayor election and first discussion phase on other days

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

    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Vote Result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['John']);
    gamePage.nextPhaseButton().click();

    // Phase : Game end
    gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
    gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', '💀 Jack (Simple-Villageois)', 'Jonathan (Simple-Villageois)', 'Jim (Simple-Villageois)']);
});

it('Werewolves - should switch to mayor dead phase if mayor dies', () => {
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

    // Start game
    configPage.startGameButton().click();
    configPage.confirmButton().click();

    // Phase : Night 1
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.werewolvesChooseNobody();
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
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jim');
    gamePage.assertItemIsInChoices('Jonathan');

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
    gamePage.assertItemIsInChoices('Jack');

    gamePage.chooseItemByName('Jonathan'); // Mayor dies
    gamePage.nextPhaseButton().click();

    // Phase : Vote Result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['Jonathan']);
    gamePage.nextPhaseButton().click();

    // Should trigger mayor dead phase
    gamePage.assertPhaseNameIsGood(MAYOR_DEAD_NO_VOTE_PHASE_TEXT);
    gamePage.chooseItemByName('Jim');
    gamePage.nextPhaseButton().click();

    // Phase : Night 2
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.werewolvesChooseNobody();
    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect([]);
    gamePage.nextPhaseButton().click();

    // Phase : Discussion before vote
    gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
    gamePage.assertChronometerIsPresent();
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Vote
    gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jim');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsNotInChoices('Jonathan');

    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Vote Result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['John']);
    gamePage.nextPhaseButton().click();

    // Phase : Game end
    gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
    gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Simple-Villageois)', '💀 Jonathan (Simple-Villageois)', 'Jim (Simple-Villageois)']);
});

it('Werewolves - should show different text if option is enabled to tell the GM to trigger a new mayor vote', () => {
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

    // Switch option to have new mayor vote when mayor dies
    configPage.changeOption(VOTE_MAYOR_DEAD_OPTION_INDEX, true);

    // Start game
    configPage.startGameButton().click();
    configPage.confirmButton().click();

    // Phase : Night 1
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.werewolvesChooseNobody();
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
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jim');
    gamePage.assertItemIsInChoices('Jonathan');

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
    gamePage.assertItemIsInChoices('Jack');

    gamePage.chooseItemByName('Jonathan'); // Mayor dies
    gamePage.nextPhaseButton().click();

    // Phase : Vote Result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['Jonathan']);
    gamePage.nextPhaseButton().click();

    // Should trigger mayor dead phase but with the text telling the GM to trigger a new vote
    gamePage.assertPhaseNameIsGood(MAYOR_DEAD_VOTE_PHASE_TEXT);
    gamePage.chooseItemByName('Jim');
    gamePage.nextPhaseButton().click();

    // Phase : Night 2
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.werewolvesChooseNobody();
    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect([]);
    gamePage.nextPhaseButton().click();

    // Phase : Discussion before vote
    gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
    gamePage.assertChronometerIsPresent();
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Vote
    gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jim');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsNotInChoices('Jonathan');

    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Vote Result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['John']);
    gamePage.nextPhaseButton().click();

    // Phase : Game end
    gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
    gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Simple-Villageois)', '💀 Jonathan (Simple-Villageois)', 'Jim (Simple-Villageois)']);
});