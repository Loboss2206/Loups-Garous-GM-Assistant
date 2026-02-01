/// <reference types='cypress' />

import { configPage } from '../../support/pages/ConfigPage';
import { gamePage } from '../../support/pages/GamePage';

import {
    CUPID_PHASE_TEXT,
    DAY_REVEAL_PHASE_TEXT,
    DISCUSSION_PHASE_TEXT,
    FIRST_DISCUSSION_PHASE_TEXT,
    GAME_END_VILLAGE_WINS_TEXT,
    GAME_END_WEREWOLVES_WIN_TEXT,
    HUNTER_PHASE_TEXT,
    HUNTER_REVEAL_PHASE_TEXT,
    LOVERS_PHASE_TEXT,
    MAYOR_ELECTION_PHASE_TEXT,
    NIGHT_PHASE_TEXT,
    VOTE_PHASE_TEXT,
    VOTE_RESULT_PHASE_TEXT,
    WEREWOLVES_PHASE_TEXT,
    WITCH_PHASE_TEXT
} from '../../support/constants';

describe('Werewolves - hunter in short games', () => {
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
        configPage.addRoleInPool('Sorcière');
        configPage.addRoleInPool('Chasseur');

        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'hunter');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'witch');

        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();
    });

    it('Hunter role - death effect at day reveal', () => {
        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.chooseItemByName('Jack');
        gamePage.nextPhaseButton().click();

        // Phase : Witch
        gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);
        gamePage.witchDontSaveButton();
        gamePage.witchDontPoisonButton();
        gamePage.nextPhaseButton().click();

        // Phase : Day
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jack']);
        gamePage.nextPhaseButton().click();

        // Phase : Hunter death effect
        gamePage.assertPhaseNameIsGood(HUNTER_PHASE_TEXT);
        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Hunter reveal
        gamePage.assertPhaseNameIsGood(HUNTER_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', '💀 Jack (Chasseur)', 'Jonathan (Sorcière)', 'Jim (Simple-Villageois)']);
    });

    it('Hunter role - death effect at vote reveal', () => {
        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Witch
        gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);
        gamePage.witchDontSaveButton();
        gamePage.witchDontPoisonButton();
        gamePage.nextPhaseButton().click();

        // Phase : Day
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jim']);
        gamePage.nextPhaseButton().click();

        // Phase : Discussion
        gamePage.assertPhaseNameIsGood(FIRST_DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Mayor Election
        gamePage.assertPhaseNameIsGood(MAYOR_ELECTION_PHASE_TEXT);
        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsNotInChoices('Jim');

        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Discussion before vote
        gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Vote
        gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
        gamePage.chooseItemByName('Jack');
        gamePage.nextPhaseButton().click();

        // Phase : Vote reveal
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jack']);
        gamePage.nextPhaseButton().click();

        // Phase : Hunter death effect
        gamePage.assertPhaseNameIsGood(HUNTER_PHASE_TEXT);
        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Hunter reveal
        gamePage.assertPhaseNameIsGood(HUNTER_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', '💀 Jack (Chasseur)', 'Jonathan (Sorcière)', '💀 Jim (Simple-Villageois)']);
    });
});

describe('Werewolves - hunter with cupid', () => {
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
        configPage.addRoleInPool('Cupidon');
        configPage.addRoleInPool('Chasseur');

        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'hunter');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'cupid');

        // Start game
        configPage.startGameButton().click();
        configPage.confirmButton().click();
    });

    it('Hunter role - kill a lover at day reveal', () => {
        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Cupid
        gamePage.assertPhaseNameIsGood(CUPID_PHASE_TEXT);
        gamePage.chooseItemByName('Jonathan');
        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Lovers
        gamePage.assertPhaseNameIsGood(LOVERS_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.chooseItemByName('Jack');
        gamePage.nextPhaseButton().click();

        // Phase : Day
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jack']);
        gamePage.nextPhaseButton().click();

        // Phase : Hunter death effect
        gamePage.assertPhaseNameIsGood(HUNTER_PHASE_TEXT);
        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Hunter reveal
        gamePage.assertPhaseNameIsGood(HUNTER_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jim', 'Jonathan']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_WEREWOLVES_WIN_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John (Loup-Garou)', '💀 Jack (Chasseur)', '💀💔 Jonathan (Cupidon)', '💀💔 Jim (Simple-Villageois)']);
    });

    it('Hunter role - kill a lover at vote reveal', () => {
        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Cupid
        gamePage.assertPhaseNameIsGood(CUPID_PHASE_TEXT);
        gamePage.chooseItemByName('Jonathan');
        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Lovers
        gamePage.assertPhaseNameIsGood(LOVERS_PHASE_TEXT);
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
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');

        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Discussion before vote
        gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Vote
        gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
        gamePage.chooseItemByName('Jack');
        gamePage.nextPhaseButton().click();

        // Phase : Vote reveal
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jack']);
        gamePage.nextPhaseButton().click();

        // Phase : Hunter death effect
        gamePage.assertPhaseNameIsGood(HUNTER_PHASE_TEXT);
        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Hunter reveal
        gamePage.assertPhaseNameIsGood(HUNTER_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John', 'Jonathan']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀💔 John (Loup-Garou)', '💀 Jack (Chasseur)', '💀💔 Jonathan (Cupidon)', 'Jim (Simple-Villageois)']);
    });

    it('Hunter role - kill when being killed by love at day reveal', () => {
        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Cupid
        gamePage.assertPhaseNameIsGood(CUPID_PHASE_TEXT);
        gamePage.chooseItemByName('Jack');
        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Lovers
        gamePage.assertPhaseNameIsGood(LOVERS_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Werewolves
        gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Day
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jim', 'Jack']);
        gamePage.nextPhaseButton().click();

        // Phase : Hunter death effect
        gamePage.assertPhaseNameIsGood(HUNTER_PHASE_TEXT);
        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Hunter reveal
        gamePage.assertPhaseNameIsGood(HUNTER_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', '💀💔 Jack (Chasseur)', 'Jonathan (Cupidon)', '💀💔 Jim (Simple-Villageois)']);
    });

    it('Hunter role - kill when being killed by love at vote reveal', () => {
        // Phase : Night 1
        gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
        gamePage.nextPhaseButton().click();

        // Phase : Cupid
        gamePage.assertPhaseNameIsGood(CUPID_PHASE_TEXT);
        gamePage.chooseItemByName('Jack');
        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Lovers
        gamePage.assertPhaseNameIsGood(LOVERS_PHASE_TEXT);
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
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jim');

        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Discussion before vote
        gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
        gamePage.assertChronometerIsPresent();
        gamePage.chronometerNextPhaseButton().click();

        // Phase : Vote
        gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
        gamePage.chooseItemByName('Jack');
        gamePage.nextPhaseButton().click();

        // Phase : Vote reveal
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jack', 'John']);
        gamePage.nextPhaseButton().click();

        // Phase : Hunter death effect
        gamePage.assertPhaseNameIsGood(HUNTER_PHASE_TEXT);
        gamePage.chooseItemByName('Jim');
        gamePage.nextPhaseButton().click();

        // Phase : Hunter reveal
        gamePage.assertPhaseNameIsGood(HUNTER_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['Jim']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀💔 John (Loup-Garou)', '💀💔 Jack (Chasseur)', 'Jonathan (Cupidon)', '💀 Jim (Simple-Villageois)']);
    });
});