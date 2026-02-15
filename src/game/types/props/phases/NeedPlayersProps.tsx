import { Player } from '../../Player';
import { CommonPhaseProps } from './CommonPhaseProps';

export interface NeedPlayersProps extends CommonPhaseProps {
    players: Player[];
}