import { CommonPhaseProps } from './CommonPhaseProps';
import { Player } from '../../Player';

export interface NeedPlayersProps extends CommonPhaseProps {
    players: Player[];
}