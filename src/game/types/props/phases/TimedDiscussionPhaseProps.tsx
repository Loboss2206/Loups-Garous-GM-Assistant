export interface TimedDiscussionPhaseProps {
    initialTime?: number;
    nextPhase: () => void;
    title: string;
    description: string;
    textNextPhase: string;
}
