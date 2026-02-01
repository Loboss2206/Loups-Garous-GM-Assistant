import { NeedToKillProps } from './NeedToKillProps';
import { Player } from '../../Player';

export interface NeedToHavePreviousDeadProps extends NeedToKillProps {
    currentPhaseDead: Player[];
}
