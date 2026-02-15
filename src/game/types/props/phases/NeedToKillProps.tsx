import { Player } from '../../Player';
import { NeedToModifyPlayersProps } from './NeedToModifyPlayersProps';

export interface NeedToKillProps extends NeedToModifyPlayersProps {
    setCurrentPhaseDead: React.Dispatch<React.SetStateAction<Player[]>>;
}
