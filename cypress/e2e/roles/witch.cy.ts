/// <reference types='cypress' />

import { configPage } from '../../support/pages/ConfigPage';
import { gamePage } from '../../support/pages/GamePage';

import {
    DAY_REVEAL_PHASE_TEXT,
    DISCUSSION_PHASE_TEXT,
    FIRST_DISCUSSION_PHASE_TEXT,
    GAME_END_VILLAGE_WINS_TEXT,
    MAYOR_ELECTION_PHASE_TEXT,
    NIGHT_PHASE_TEXT,
    VOTE_PHASE_TEXT,
    VOTE_RESULT_PHASE_TEXT,
    WEREWOLVES_PHASE_TEXT,
    WITCH_2_POTIONS_OPTION_INDEX,
    WITCH_PHASE_TEXT
} from '../../support/constants';

describe('Werewolves - witch can use only 1 potion or not depending on option', () => {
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
        configPage.addRoleInPool('Simple-Villageois');

        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'villager');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'witch');
    });

    it('Witch role - can only use one potion per night', () => {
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

        // Phase : Witch
        gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);

        // The witch can save and poison
        gamePage.assertWitchCanSave();
        gamePage.assertWitchCanPoison();

        // After clicking on save, poison potion should be disabled
        gamePage.witchSaveButton();
        gamePage.assertWitchCanSave();
        gamePage.assertWitchCannotPoison('La Sorcière ne peut utiliser qu\'une potion par nuit');

        // After clicking on don't save, poison potion should be enabled again
        gamePage.witchDontSaveButton();
        gamePage.assertWitchCanSave();
        gamePage.assertWitchCanPoison();

        // After clicking on poison, save potion should be disabled
        gamePage.chooseItemByName('John');
        gamePage.assertWitchCannotSave('La Sorcière ne peut utiliser qu\'une potion par nuit');
        gamePage.assertWitchCanPoison();

        gamePage.nextPhaseButton().click();

        // Phase : Day
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Simple-Villageois)', 'Jonathan (Sorcière)', 'Jim (Simple-Villageois)']);
    });

    it('Witch role - can use two potions per night', () => {
        // Option to allow witch to use 2 potions the same night
        configPage.changeOption(WITCH_2_POTIONS_OPTION_INDEX, true);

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

        // Phase : Witch
        gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);

        // The witch can save and poison
        gamePage.assertWitchCanSave();
        gamePage.assertWitchCanPoison();

        // After clicking on save, poison potion should still be enabled
        gamePage.witchSaveButton();
        gamePage.assertWitchCanSave();
        gamePage.assertWitchCanPoison();

        // After clicking on don't save, poison potion should still be enabled
        gamePage.witchDontSaveButton();
        gamePage.assertWitchCanSave();
        gamePage.assertWitchCanPoison();

        // After clicking on poison, save potion should still be enabled
        gamePage.chooseItemByName('John');
        gamePage.assertWitchCanSave();
        gamePage.assertWitchCanPoison();

        gamePage.nextPhaseButton().click();

        // Phase : Day
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Simple-Villageois)', 'Jonathan (Sorcière)', 'Jim (Simple-Villageois)']);
    });
});

it('Witch role - witch can\'t use the same potion twice in the game', () => {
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
    configPage.addRoleInPool('Simple-Villageois');
    configPage.addRoleInPool('Loup-Garou');
    configPage.addRoleInPool('Sorcière');
    configPage.addRoleInPool('Simple-Villageois');
    configPage.addRoleInPool('Simple-Villageois');

    // Roles distribution
    configPage.setRoleForPlayer('John', 'werewolf');
    configPage.setRoleForPlayer('Jack', 'villager');
    configPage.setRoleForPlayer('Jim', 'villager');
    configPage.setRoleForPlayer('Jonathan', 'witch');
    configPage.setRoleForPlayer('Joseph', 'villager');

    configPage.changeOption(WITCH_2_POTIONS_OPTION_INDEX, true);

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

    // Phase : Witch
    gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);

    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jim');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsInChoices('Joseph');
    gamePage.assertItemIsNotInChoices('👨‍🌾 Jack');

    // The witch can save and poison
    gamePage.assertWitchCanSave();
    gamePage.assertWitchCanPoison();

    // After clicking on save, poison potion should still be enabled
    gamePage.witchSaveButton();
    gamePage.witchDontPoisonButton();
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
    gamePage.assertItemIsInChoices('Joseph');

    gamePage.chooseItemByName('Jonathan');
    gamePage.nextPhaseButton().click();

    // Phase : Discussion before vote
    gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
    gamePage.assertChronometerIsPresent();
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Vote
    gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jim');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsInChoices('Joseph');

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
    gamePage.chooseItemByName('Jim');
    gamePage.nextPhaseButton().click();

    // Phase : Witch
    gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);

    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsInChoices('Joseph');
    gamePage.assertItemIsNotInChoices('👨‍🌾 Jim');

    // The witch can't save but can still poison
    gamePage.assertWitchCannotSave('Plus de Potion de Vie pour la sorcière');
    gamePage.assertWitchCanPoison();

    // Use poison
    gamePage.chooseItemByName('Joseph');
    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['Jim', 'Joseph']);
    gamePage.nextPhaseButton().click();

    // Phase : Discussion before vote
    gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
    gamePage.assertChronometerIsPresent();
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Vote
    gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsNotInChoices('Jim');
    gamePage.assertItemIsNotInChoices('Joseph');

    gamePage.villageChooseNobody();
    gamePage.nextPhaseButton().click();

    // Phase : Vote Result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect([]);
    gamePage.nextPhaseButton().click();

    // Phase : Night 3
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Witch
    gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);

    gamePage.assertItemIsNotInChoices('Jack');
    gamePage.assertItemIsNotInChoices('Jonathan');
    gamePage.assertItemIsNotInChoices('John');
    gamePage.assertItemIsNotInChoices('Jim');
    gamePage.assertItemIsNotInChoices('Joseph');

    // The witch can't save or poison
    gamePage.assertWitchCannotSave('Plus de Potion de Vie pour la sorcière');
    gamePage.assertWitchCannotPoison('Plus de Potion de Poison pour la sorcière');

    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['John']);
    gamePage.nextPhaseButton().click();

    // Phase : Game end
    gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
    gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Simple-Villageois)', '💀 Jim (Simple-Villageois)', 'Jonathan (Sorcière)', '💀 Joseph (Simple-Villageois)']);
});

describe('Werewolves - witch behavior when no wolf victim', () => {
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
        configPage.addRoleInPool('Simple-Villageois');

        // Roles distribution
        configPage.setRoleForPlayer('John', 'werewolf');
        configPage.setRoleForPlayer('Jack', 'villager');
        configPage.setRoleForPlayer('Jim', 'villager');
        configPage.setRoleForPlayer('Jonathan', 'witch');
    });

    it('Witch role - witch can\'t use life potion if there is no wolf victim', () => {
        configPage.changeOption(WITCH_2_POTIONS_OPTION_INDEX, true);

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

        // Phase : Witch
        gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);

        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jack');

        // The witch can't save because there is no wolf victim
        gamePage.assertWitchCannotSave('Personne à sauver ce tour-ci');
        gamePage.assertWitchCanPoison();

        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Day
        gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Simple-Villageois)', 'Jim (Simple-Villageois)', 'Jonathan (Sorcière)']);
    });

    it('Witch role - witch able to not use poison potion if there is no wolf victim', () => {
        configPage.changeOption(WITCH_2_POTIONS_OPTION_INDEX, true);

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

        // Phase : Witch
        gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);

        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jack');

        // The witch can't save because there is no wolf victim
        gamePage.assertWitchCannotSave('Personne à sauver ce tour-ci');
        gamePage.assertWitchCanPoison();
        cy.wait(1000);

        gamePage.witchDontPoisonButton();

        cy.wait(1000);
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
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');

        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Vote Result
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Simple-Villageois)', 'Jim (Simple-Villageois)', 'Jonathan (Sorcière)']);
    });

    it('Witch role - witch able to not use poison potion if there is no wolf victim but with witch option false', () => {
        configPage.changeOption(WITCH_2_POTIONS_OPTION_INDEX, false);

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

        // Phase : Witch
        gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);

        gamePage.assertItemIsInChoices('John');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');
        gamePage.assertItemIsInChoices('Jack');

        // The witch can't save because there is no wolf victim
        gamePage.assertWitchCannotSave('Personne à sauver ce tour-ci');
        gamePage.assertWitchCanPoison();

        gamePage.witchDontPoisonButton();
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
        gamePage.assertItemIsInChoices('Jack');
        gamePage.assertItemIsInChoices('Jim');
        gamePage.assertItemIsInChoices('Jonathan');

        gamePage.chooseItemByName('John');
        gamePage.nextPhaseButton().click();

        // Phase : Vote Result
        gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
        gamePage.assertListOfItemsIsCorrect(['John']);
        gamePage.nextPhaseButton().click();

        // Phase : Game end
        gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
        gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Simple-Villageois)', 'Jim (Simple-Villageois)', 'Jonathan (Sorcière)']);
    });
});