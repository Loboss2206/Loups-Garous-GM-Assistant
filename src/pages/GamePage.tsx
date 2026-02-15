import { useEffect, useRef, useState } from 'react';
import Cupidon from '../game/components/phases/base/Cupid';
import Hunter from '../game/components/phases/base/Hunter';
import Seer from '../game/components/phases/base/Seer';
import Thief from '../game/components/phases/base/Thief';
import Werewolf from '../game/components/phases/base/Werewolf';
import Witch from '../game/components/phases/base/Witch';
import Mayor from '../game/components/phases/common/Mayor';
import PassivePhase from '../game/components/phases/common/PassivePhase';
import Vote from '../game/components/phases/common/Vote';
import CustomAlert from '../game/components/UI/CustomAlert';
import EventLogger from '../game/components/UI/EventLogger';
import { AbilitiesUsed } from '../game/types/AbiilitiesUsed';
import { Event } from '../game/types/Event';
import { Option } from '../game/types/Option';
import { Phases } from '../game/types/Phases';
import { Player } from '../game/types/Player';
import { AlertProps } from '../game/types/props/components/AlertProps';
import { Role } from '../game/types/Role';
import { SpecialPhases } from '../game/types/SpecialPhases';
import { useTextes } from '../TextContext';

import {
  CUPID_ID,
  HUNTER_ID,
  MAYOR_EMOJI,
  OPTION_THIEF_CHANGE_EVERY_NIGHT_ID,
  OPTION_VOTE_MAYOR_DEAD_ID,
  SEER_ID,
  THIEF_ID,
  WEREWOLF_ID,
  WEREWOLVES_TEAM,
  WITCH_ID,
  availablePhases,
  phaseBackgrounds,
  useOptionsDefinitions,
  useRolesDefinitions
} from '../constants';

import {
  getAlivePlayers,
  getAliveRoles,
  getLovers,
  getNumberOfPlayersInTeam,
  getPlayerDisplay,
  killPlayer
} from '../game/utils/players';

import TimedDiscussionPhase from '../game/components/phases/common/TimedDiscussionPhase';

function GamePage() {
  const { textes } = useTextes();
  const ROLES_DEFINITIONS = useRolesDefinitions();
  const OPTIONS_DEFINITIONS = useOptionsDefinitions();

  const phases = availablePhases;

  const [players, setPlayers] = useState<Player[]>(() => {
    const saved = localStorage.getItem('players');
    let playersStorage = [];
    if (saved) playersStorage = JSON.parse(saved);
    return playersStorage;
  });

  const [rolesPool, setRolesPool] = useState<Role[]>(() => {
    const saved = localStorage.getItem('rolesPool');
    let rolesPoolStorage = [];
    if (saved) rolesPoolStorage = JSON.parse(saved);
    return rolesPoolStorage;
  });

  const [options] = useState<Option[]>(() => {
    const saved = localStorage.getItem('options');
    let optionsStorage = [];
    if (saved) optionsStorage = JSON.parse(saved);
    return optionsStorage;
  });

  const [events, setEvents] = useState<Event[]>([]);
  const [alert, setAlert] = useState<AlertProps>();

  const [numberDay, setNumberDay] = useState(1);

  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [savedPhaseIndex, setSavedPhaseIndex] = useState(-1);
  const [currentSpecialPhase, setCurrentSpecialPhase] = useState('');

  const [currentPhaseDead, setCurrentPhaseDead] = useState<Player[]>([]);
  const [mayor, setMayor] = useState<Player>();

  const [abilitiesUsed, setAbilitiesUsed] = useState<AbilitiesUsed>({
    WITCH_ID: { 'heal': 0, 'poison': 0 }
  });

  const isProcessingBeforeRevealRef = useRef(false);

  const [isGameFinished, setIsGameFinished] = useState(false);

  useEffect(() => {
    localStorage.setItem('rolesPool', JSON.stringify(rolesPool));
  }, [rolesPool]);

  useEffect(() => {
    if (phases[currentPhaseIndex] === Phases.DAY_REVEAL || phases[currentPhaseIndex] === Phases.VOTE_REVEAL) {
      isProcessingBeforeRevealRef.current = true;
      processBeforeReveal();
    }
  }, [currentPhaseIndex]);

  useEffect(() => {
    if (currentSpecialPhase === SpecialPhases.HUNTER_REVEAL) {
      isProcessingBeforeRevealRef.current = true;
      processBeforeReveal();
    }
  }, [currentSpecialPhase]);

  useEffect(() => {
    if (isProcessingBeforeRevealRef.current) {
      return;
    }

    if (!isNight() && !isRevealPhase()) {
      if (checkGameFinished()) {
        setIsGameFinished(true);
      }
    }
  }, [currentPhaseDead, isProcessingBeforeRevealRef.current, players]);

  useEffect(() => {
    if (isGameFinished) {
      setCurrentPhaseIndex(-1);
    }
  }, [isGameFinished]);

  function checkSpecialPhases() {
    const hunter = players.find(p => p.role === HUNTER_ID);

    // Hunter
    if (hunter && currentPhaseDead.some(p => p.id === hunter.id)) {
      if (savedPhaseIndex === -1) setSavedPhaseIndex(currentPhaseIndex);
      setCurrentPhaseIndex(-1);
      setCurrentSpecialPhase(SpecialPhases.DEAD_HUNTER);

      setCurrentPhaseDead(prev => prev.filter(p => p.id !== hunter.id));
      return;
    }

    // End of deadly special phases
    if (checkGameFinished()) {
      setIsGameFinished(true);
      return;
    }

    // Mayor
    if (mayor && currentPhaseDead.some(p => p.id === mayor.id)) {
      if (savedPhaseIndex === -1) setSavedPhaseIndex(currentPhaseIndex);
      setCurrentPhaseIndex(-1);
      setCurrentSpecialPhase(SpecialPhases.DEAD_MAYOR);

      setCurrentPhaseDead(prev => prev.filter(p => p.id !== mayor.id));
      return;
    }

    setCurrentPhaseIndex(savedPhaseIndex !== -1 ? savedPhaseIndex : currentPhaseIndex);
    setSavedPhaseIndex(-1);
    setCurrentSpecialPhase('');
    nextPhase();
  }

  function processBeforeReveal() {
    isProcessingBeforeRevealRef.current = true;

    let deadList = [...currentPhaseDead];

    // ----- LOVERS -----
    const lovers = players.filter(p => p.lover);
    if (lovers.length === 2) {
      const aliveLovers = lovers.filter(p => p.alive);

      if (aliveLovers.length === 1) {
        const lastLover = aliveLovers[0];
        const otherLover = lovers.find(p => p !== lastLover);

        deadList = killPlayer(setPlayers, deadList, lastLover);
        setCurrentPhaseDead(deadList);

        if (lastLover && otherLover) {
          addEvent(
            `${getPlayerDisplay(lastLover, ROLES_DEFINITIONS, false)} ${textes.lovers.textEvent1} (${otherLover.name})`
          );
        }
      }
    }

    setTimeout(() => {
      isProcessingBeforeRevealRef.current = false;
    }, 0);
  }

  function checkGameFinished() {
    const alivePlayers = getAlivePlayers(players);
    const alivePlayersNumber = alivePlayers.length;
    const loversNumber = getLovers(alivePlayers).length;
    const wereWolvesNumber = getNumberOfPlayersInTeam(alivePlayers, WEREWOLVES_TEAM, ROLES_DEFINITIONS);

    // Draw
    if (alivePlayersNumber === 0) {
      setCurrentSpecialPhase(SpecialPhases.DRAW);
      return true;
    }

    // Lovers won
    if (loversNumber === 2 && alivePlayersNumber === 2) {
      setCurrentSpecialPhase(SpecialPhases.LOVERS_WON);
      return true;
    }

    // Village won
    if (wereWolvesNumber === 0 && alivePlayersNumber > 0) {
      setCurrentSpecialPhase(SpecialPhases.VILLAGE_WON);
      return true;
    }

    // Werewolves won
    if ((alivePlayersNumber - wereWolvesNumber) <= wereWolvesNumber) {
      setCurrentSpecialPhase(SpecialPhases.WEREWOLVES_WON);
      return true;
    }

    return false;
  }

  function nextPhase() {
    setCurrentPhaseIndex(prev => {
      let nextIndex = (prev + 1) % phases.length;

      while (shouldSkipPhase(phases[nextIndex], players)) {
        nextIndex = (nextIndex + 1) % phases.length;
      }

      if (phases[nextIndex] === Phases.NIGHT) processNewNight();

      return nextIndex;
    });
  }

  function shouldSkipPhase(phase, players) {
    const aliveRoles = getAliveRoles(players);
    const thiefChangeEveryNight = options.find(o => o.id === OPTION_THIEF_CHANGE_EVERY_NIGHT_ID) ?? OPTIONS_DEFINITIONS.find(o => o.id === OPTION_THIEF_CHANGE_EVERY_NIGHT_ID)?.enabled;

    const phaseRoleMap = {
      cupid: CUPID_ID,
      lovers: CUPID_ID,
      seer: SEER_ID,
      werewolves: WEREWOLF_ID,
      witch: WITCH_ID,
      thief: THIEF_ID,
    };

    const onlyDayOne = [
      !thiefChangeEveryNight ? Phases.THIEF : null,
      Phases.CUPID,
      Phases.LOVERS,
      Phases.LITTLE_DISCUSSION,
      Phases.MAYOR
    ].filter(Boolean);

    if (numberDay != 1 && onlyDayOne.includes(phase)) return true;

    if (phaseRoleMap[phase] && !aliveRoles.includes(phaseRoleMap[phase])) return true;

    return false;
  }

  function addEvent(message, type = '') {
    const currentTime = new Date().toLocaleString().substring(12, 22);


    setEvents((s) => [...s, {
      time: currentTime,
      message: message,
      type: type
    }]);
  }

  function canUseAbility(role: string, ability: string, maxUses = 1) {
    const roleAbilities = abilitiesUsed[role] || {};
    const usedCount = roleAbilities[ability] || 0;

    return usedCount < maxUses;
  }

  function UseAbility(role: string, ability: string) {
    setAbilitiesUsed(prev => {
      const roleAbilities = prev[role] || {};
      const usedCount = roleAbilities[ability] || 0;

      return {
        ...prev,
        [role]: {
          ...roleAbilities,
          [ability]: usedCount + 1
        }
      };
    });
  }

  function processNewNight() {
    setNumberDay(d => d + 1);
    setCurrentPhaseDead([]);
  }

  function isNight() {
    const indexDay = phases.indexOf(Phases.DAY_REVEAL);
    if (currentPhaseIndex < indexDay) return true;
    return false;
  }

  function isRevealPhase() {
    const revealPhases = [Phases.DAY_REVEAL, Phases.VOTE_REVEAL, SpecialPhases.HUNTER_REVEAL];
    return revealPhases.includes(phases[currentPhaseIndex]) || revealPhases.includes(currentSpecialPhase as Phases);
  }

  function getCurrentTimeGame() {
    if (currentPhaseIndex == -1) return '';

    if (isNight()) return textes.common.gamePage.night + ' #' + numberDay;
    return textes.common.gamePage.day + ' #' + numberDay;
  }

  function getBackground() {
    return currentSpecialPhase == '' ?
      phaseBackgrounds[phases[currentPhaseIndex]] :
      phaseBackgrounds[currentSpecialPhase];
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackground()} p-6 flex flex-col`}>
      <div className='text-lg font-bold grid grid-cols-3 items-center mb-4'>

        <p className={`${mayor ? 'bg-white/20 backdrop-blur-md shadow-md' : ''} px-4 py-2 rounded-xl`}>
          {mayor ? `${MAYOR_EMOJI} ${textes.common.mayor} : ${mayor.name}` : ''}
        </p>


        <p className='text-center text-xl font-extrabold tracking-wide'>
          {getCurrentTimeGame()}
        </p>

        <div></div>
      </div>

      <div className='flex flex-col flex-1 items-center justify-center'>
        {phases[currentPhaseIndex] === Phases.NIGHT && (
          <PassivePhase
            idPhase={phases[currentPhaseIndex]}
            nextPhase={nextPhase}
            title={textes.night.title}
            description={textes.night.description}
            textButton={textes.common.nextButton}
          />
        )}

        {phases[currentPhaseIndex] === Phases.DAY_REVEAL && (
          <PassivePhase
            idPhase={phases[currentPhaseIndex]}
            nextPhase={checkSpecialPhases}
            currentPhaseDead={currentPhaseDead}
            title={textes.day_reveal.title}
            description={textes.day_reveal.description}
            noDeathsMessage={textes.common.noDeaths}
            textButton={textes.common.nextButton}
          />
        )}

        {phases[currentPhaseIndex] === Phases.VOTE_REVEAL && (
          <PassivePhase
            idPhase={phases[currentPhaseIndex]}
            nextPhase={checkSpecialPhases}
            currentPhaseDead={currentPhaseDead}
            title={textes.vote_reveal.title}
            description={textes.vote_reveal.description}
            noDeathsMessage={textes.common.noDeaths}
            textButton={textes.common.nextButton}
          />
        )}

        {currentSpecialPhase === SpecialPhases.HUNTER_REVEAL && (
          <PassivePhase
            idPhase={currentSpecialPhase}
            nextPhase={checkSpecialPhases}
            currentPhaseDead={currentPhaseDead}
            title={textes.hunter_reveal.title}
            description={textes.hunter_reveal.description}
            noDeathsMessage={textes.common.noDeaths}
            textButton={textes.common.nextButton}
          />
        )}

        {phases[currentPhaseIndex] === Phases.LOVERS && (
          <PassivePhase
            idPhase={phases[currentPhaseIndex]}
            players={players}
            nextPhase={nextPhase}
            title={textes.lovers.title}
            description={textes.lovers.description}
            textButton={textes.common.nextButton}
          />
        )}

        {currentSpecialPhase === SpecialPhases.VILLAGE_WON && (
          <PassivePhase
            idPhase={currentSpecialPhase}
            players={players}
            nextPhase={() => window.location.href = '/config'}
            title={textes.common.village_won}
            description={textes.common.reveal_players}
            textButton={textes.common.restartButton}
          />
        )}

        {currentSpecialPhase === SpecialPhases.WEREWOLVES_WON && (
          <PassivePhase
            idPhase={currentSpecialPhase}
            players={players}
            nextPhase={() => window.location.href = '/config'}
            title={textes.common.werewolves_won}
            description={textes.common.reveal_players}
            textButton={textes.common.restartButton}
          />
        )}

        {currentSpecialPhase === SpecialPhases.LOVERS_WON && (
          <PassivePhase
            idPhase={currentSpecialPhase}
            players={players}
            nextPhase={() => window.location.href = '/config'}
            title={textes.lovers.won}
            description={textes.common.reveal_players}
            textButton={textes.common.restartButton}
          />
        )}

        {currentSpecialPhase === SpecialPhases.DRAW && (
          <PassivePhase
            idPhase={currentSpecialPhase}
            players={players}
            nextPhase={() => window.location.href = '/config'}
            title={textes.common.draw}
            description={textes.common.reveal_players}
            textButton={textes.common.restartButton}
          />
        )}

        {phases[currentPhaseIndex] === Phases.LITTLE_DISCUSSION && (
          <TimedDiscussionPhase
            nextPhase={nextPhase}
            title={textes.little_discussion.title}
            description={textes.little_discussion.description}
            textNextPhase={textes.common.nextIsMayor}
          />
        )}

        {phases[currentPhaseIndex] === Phases.DISCUSSION && (
          <TimedDiscussionPhase
            nextPhase={nextPhase}
            title={textes.discussion.title}
            description={textes.discussion.description}
            textNextPhase={textes.common.nextIsVillageVote}
          />
        )}

        {phases[currentPhaseIndex] === Phases.MAYOR && (
          <Mayor
            players={players}
            addEvent={addEvent}
            setMayor={setMayor}
            nextPhase={nextPhase}
            title={textes.mayor.title}
            description={textes.mayor.description}
          />
        )}

        {currentSpecialPhase === SpecialPhases.DEAD_MAYOR && (
          <Mayor
            players={players}
            addEvent={addEvent}
            setMayor={setMayor}
            nextPhase={checkSpecialPhases}
            title={
              (options.find(o => o.id === OPTION_VOTE_MAYOR_DEAD_ID) ?? OPTIONS_DEFINITIONS.find(o => o.id === OPTION_VOTE_MAYOR_DEAD_ID))?.enabled
                ? textes.mayor.newMayor.title
                : textes.mayor.newMayor.titleNoVote
            }
            description={
              (options.find(o => o.id === OPTION_VOTE_MAYOR_DEAD_ID) ?? OPTIONS_DEFINITIONS.find(o => o.id === OPTION_VOTE_MAYOR_DEAD_ID))?.enabled
                ? textes.mayor.newMayor.description
                : textes.mayor.newMayor.descriptionNoVote}
          />
        )}

        {phases[currentPhaseIndex] === Phases.VOTE && (
          <Vote
            players={players}
            setPlayers={setPlayers}
            addEvent={addEvent}
            setCurrentPhaseDead={setCurrentPhaseDead}
            nextPhase={checkSpecialPhases}
            options={options}
          />
        )}

        {phases[currentPhaseIndex] === Phases.THIEF && (
          <Thief
            players={players}
            setPlayers={setPlayers}
            rolesPool={rolesPool}
            setRolesPool={setRolesPool}
            addEvent={addEvent}
            nextPhase={nextPhase}
            options={options}
          />
        )}

        {phases[currentPhaseIndex] === Phases.CUPID && (
          <Cupidon
            players={players}
            setPlayers={setPlayers}
            addEvent={addEvent}
            nextPhase={nextPhase}
          />
        )}

        {phases[currentPhaseIndex] === Phases.SEER && (
          <Seer
            players={players}
            addEvent={addEvent}
            nextPhase={nextPhase}
          />
        )}

        {phases[currentPhaseIndex] === Phases.WEREWOLVES && (
          <Werewolf
            players={players}
            setPlayers={setPlayers}
            addEvent={addEvent}
            currentPhaseDead={currentPhaseDead}
            setCurrentPhaseDead={setCurrentPhaseDead}
            nextPhase={nextPhase}
          />
        )}

        {phases[currentPhaseIndex] === Phases.WITCH && (
          <Witch
            players={players}
            setPlayers={setPlayers}
            addEvent={addEvent}
            currentPhaseDead={currentPhaseDead}
            setCurrentPhaseDead={setCurrentPhaseDead}
            nextPhase={nextPhase}
            canUseAbility={canUseAbility}
            UseAbility={UseAbility}
            options={options}
          />
        )}

        {currentSpecialPhase === SpecialPhases.DEAD_HUNTER && (
          <Hunter
            players={players}
            setPlayers={setPlayers}
            addEvent={addEvent}
            setCurrentPhaseDead={setCurrentPhaseDead}
            nextPhase={() => setCurrentSpecialPhase(SpecialPhases.HUNTER_REVEAL)}
          />
        )}
      </div>

      <EventLogger events={events} />

      {alert && (
        <CustomAlert
          message={alert.message}
          type={alert.type}
          duration={alert.duration}
          onClose={() => setAlert(undefined)}
        />
      )}

      <footer className='max-w-6xl mx-auto mt-6 text-sm text-gray-500'>
        {textes.common.gamePage.reminderUseCaseApp}
      </footer>
    </div>
  );
}

export default GamePage;
