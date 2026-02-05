/// <reference types='cypress' />

import { configPage } from '../support/pages/ConfigPage';
import { gamePage } from '../support/pages/GamePage';

import {
  CUPID_PHASE_TEXT,
  DAY_REVEAL_PHASE_TEXT,
  DISCUSSION_PHASE_TEXT,
  FIRST_DISCUSSION_PHASE_TEXT,
  GAME_END_DRAW_TEXT,
  GAME_END_LOVERS_WIN_TEXT,
  GAME_END_VILLAGE_WINS_TEXT,
  GAME_END_WEREWOLVES_WIN_TEXT,
  LOVERS_PHASE_TEXT,
  MAYOR_DEAD_NO_VOTE_PHASE_TEXT,
  MAYOR_ELECTION_PHASE_TEXT,
  NIGHT_PHASE_TEXT,
  SEER_PHASE_TEXT,
  VOTE_PHASE_TEXT,
  VOTE_RESULT_PHASE_TEXT,
  WEREWOLVES_PHASE_TEXT,
  WITCH_PHASE_TEXT
} from '../support/constants';

describe('Werewolves - basic short games', () => {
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

    // Roles distribution
    configPage.rolesButton().click();
    configPage.enterNumberOfPlayers(4);
    configPage.setRoleForPlayer('John', 'werewolf');
    configPage.setRoleForPlayer('Jack', 'witch');
    configPage.setRoleForPlayer('Jim', 'seer');
    configPage.setRoleForPlayer('Jonathan', 'cupid');

    // Start game
    configPage.startGameButton().click();
    configPage.confirmButton().click();
  });

  it('4-player game - Draw', () => {
    // Phase : Night 1
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Cupid
    gamePage.assertPhaseNameIsGood(CUPID_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsInChoices('Jim');

    gamePage.chooseItemByName('Jack');
    gamePage.chooseItemByName('Jonathan');
    gamePage.nextPhaseButton().click();

    // Phase : Lovers
    gamePage.assertPhaseNameIsGood(LOVERS_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Seer
    gamePage.assertPhaseNameIsGood(SEER_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsInChoices('Jim');

    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsInChoices('Jim');

    gamePage.chooseItemByName('Jim');
    gamePage.nextPhaseButton().click();

    // Phase : Witch
    gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsNotInChoices('🔮 Jim');

    gamePage.witchSaveButton();
    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertTextNoDeaths();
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
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsInChoices('Jim');

    gamePage.chooseItemByName('Jim');
    gamePage.nextPhaseButton().click();

    // Phase : Vote result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['Jim']);
    gamePage.nextPhaseButton().click();

    // Phase : Mayor death
    gamePage.assertPhaseNameIsGood(MAYOR_DEAD_NO_VOTE_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsNotInChoices('Jim');
    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Night 2
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jack');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsNotInChoices('Jim');

    gamePage.chooseItemByName('Jack');
    gamePage.nextPhaseButton().click();

    // Phase : Witch
    gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);
    gamePage.assertItemIsInChoices('John');
    gamePage.assertItemIsInChoices('Jonathan');
    gamePage.assertItemIsNotInChoices('🧪 Jack');
    gamePage.assertItemIsNotInChoices('🔮 Jim');

    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['John', 'Jack', 'Jonathan']);
    gamePage.nextPhaseButton().click();

    // Phase : Game end
    gamePage.assertPhaseNameIsGood(GAME_END_DRAW_TEXT);
    gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', '💀💔 Jack (Sorcière)', '💀💔 Jonathan (Cupidon)', '💀 Jim (Voyante)']);

  });

  it('4-player game - Village wins', () => {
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

    // Phase : Seer
    gamePage.assertPhaseNameIsGood(SEER_PHASE_TEXT);
    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.chooseItemByName('Jonathan');
    gamePage.nextPhaseButton().click();

    // Phase : Witch
    gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);
    gamePage.witchSaveButton();
    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertTextNoDeaths();
    gamePage.nextPhaseButton().click();

    // Phase : Discussion
    gamePage.assertPhaseNameIsGood(FIRST_DISCUSSION_PHASE_TEXT);
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Mayor Election
    gamePage.assertPhaseNameIsGood(MAYOR_ELECTION_PHASE_TEXT);
    gamePage.chooseItemByName('Jonathan');
    gamePage.nextPhaseButton().click();

    // Phase : Discussion before vote
    gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Vote
    gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Vote result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['John']);
    gamePage.nextPhaseButton().click();

    // Phase : Game end
    gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
    gamePage.assertListOfItemsIsCorrect(['💀 John (Loup-Garou)', 'Jack (Sorcière)', 'Jonathan (Cupidon)', 'Jim (Voyante)']);

  });

  it('4-player game - Werewolves wins', () => {
    // Phase : Night 1
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Cupid
    gamePage.assertPhaseNameIsGood(CUPID_PHASE_TEXT);
    gamePage.chooseItemByName('Jim');
    gamePage.chooseItemByName('Jonathan');
    gamePage.nextPhaseButton().click();

    // Phase : Lovers
    gamePage.assertPhaseNameIsGood(LOVERS_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Seer
    gamePage.assertPhaseNameIsGood(SEER_PHASE_TEXT);
    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.chooseItemByName('Jack');
    gamePage.nextPhaseButton().click();

    // Phase : Witch
    gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);
    gamePage.witchSaveButton();
    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect([]);
    gamePage.nextPhaseButton().click();

    // Phase : Discussion
    gamePage.assertPhaseNameIsGood(FIRST_DISCUSSION_PHASE_TEXT);
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Mayor Election
    gamePage.assertPhaseNameIsGood(MAYOR_ELECTION_PHASE_TEXT);
    gamePage.chooseItemByName('Jonathan');
    gamePage.nextPhaseButton().click();

    // Phase : Discussion before vote
    gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Vote
    gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
    gamePage.chooseItemByName('Jim');
    gamePage.nextPhaseButton().click();

    // Phase : Vote result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['Jim', 'Jonathan']);
    gamePage.nextPhaseButton().click();

    // Phase : Game end
    gamePage.assertPhaseNameIsGood(GAME_END_WEREWOLVES_WIN_TEXT);
    gamePage.assertListOfItemsIsCorrect(['Jim', 'Jonathan']);
    gamePage.assertListOfItemsIsCorrect(['John (Loup-Garou)', 'Jack (Sorcière)', '💀💔 Jonathan (Cupidon)', '💀💔 Jim (Voyante)']);
  });

  it('4-player game - Lovers wins', () => {
    // Phase : Night 1
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Cupid
    gamePage.assertPhaseNameIsGood(CUPID_PHASE_TEXT);
    gamePage.chooseItemByName('John');
    gamePage.chooseItemByName('Jonathan');
    gamePage.nextPhaseButton().click();

    // Phase : Lovers
    gamePage.assertPhaseNameIsGood(LOVERS_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Seer
    gamePage.assertPhaseNameIsGood(SEER_PHASE_TEXT);
    gamePage.chooseItemByName('John');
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

    // Phase : Discussion
    gamePage.assertPhaseNameIsGood(FIRST_DISCUSSION_PHASE_TEXT);
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Mayor Election
    gamePage.assertPhaseNameIsGood(MAYOR_ELECTION_PHASE_TEXT);
    gamePage.chooseItemByName('Jonathan');
    gamePage.nextPhaseButton().click();

    // Phase : Discussion before vote
    gamePage.assertPhaseNameIsGood(DISCUSSION_PHASE_TEXT);
    gamePage.chronometerNextPhaseButton().click();

    // Phase : Vote
    gamePage.assertPhaseNameIsGood(VOTE_PHASE_TEXT);
    gamePage.chooseItemByName('Jim');
    gamePage.nextPhaseButton().click();

    // Phase : Vote result
    gamePage.assertPhaseNameIsGood(VOTE_RESULT_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['Jim']);
    gamePage.nextPhaseButton().click();

    // Phase : Game end
    gamePage.assertPhaseNameIsGood(GAME_END_LOVERS_WIN_TEXT);
    gamePage.assertListOfItemsIsCorrect(['John (Loup-Garou)', '💀 Jack (Sorcière)', 'Jonathan (Cupidon)', '💀 Jim (Voyante)']);
  });

  it('4-player game - Day reveal phase appears before end game', () => {
    // Phase : Night 1
    gamePage.assertPhaseNameIsGood(NIGHT_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Cupid
    gamePage.assertPhaseNameIsGood(CUPID_PHASE_TEXT);
    gamePage.chooseItemByName('John');
    gamePage.chooseItemByName('Jim');
    gamePage.nextPhaseButton().click();

    // Phase : Lovers
    gamePage.assertPhaseNameIsGood(LOVERS_PHASE_TEXT);
    gamePage.nextPhaseButton().click();

    // Phase : Seer
    gamePage.assertPhaseNameIsGood(SEER_PHASE_TEXT);
    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Werewolves
    gamePage.assertPhaseNameIsGood(WEREWOLVES_PHASE_TEXT);
    gamePage.chooseItemByName('Jack');
    gamePage.nextPhaseButton().click();

    // Phase : Witch
    gamePage.assertPhaseNameIsGood(WITCH_PHASE_TEXT);
    gamePage.chooseItemByName('John');
    gamePage.nextPhaseButton().click();

    // Phase : Day
    gamePage.assertPhaseNameIsGood(DAY_REVEAL_PHASE_TEXT);
    gamePage.assertListOfItemsIsCorrect(['John', 'Jack', 'Jim']);
    gamePage.nextPhaseButton().click();

    // Phase : Game end
    gamePage.assertPhaseNameIsGood(GAME_END_VILLAGE_WINS_TEXT);
    gamePage.assertListOfItemsIsCorrect(['💀💔 John (Loup-Garou)', '💀 Jack (Sorcière)', '💀💔 Jim (Voyante)', 'Jonathan (Cupidon)']);
  });
});