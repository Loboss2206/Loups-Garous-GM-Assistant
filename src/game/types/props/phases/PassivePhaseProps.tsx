import { Player } from '../../Player';

export interface PassivePhaseProps {
    idPhase: string;
    players?: Player[];
    currentPhaseDead?: Player[];
    nextPhase: () => void;
    title: string;
    description: string;
    noDeathsMessage?: string;
    textButton: string;
}