export interface CommonPhaseProps {
    addEvent: (messageEvent: string) => void;
    nextPhase: () => void;
}