import { Player } from '../../Player';
import { NeedToKillProps } from './NeedToKillProps';

export interface NeedToHavePreviousDeadProps extends NeedToKillProps {
    currentPhaseDead: Player[];
}
