import { NeedToModifyPlayersProps } from './NeedToModifyPlayersProps';
import { Player } from '../../Player';

export interface NeedToKillProps extends NeedToModifyPlayersProps {
    setCurrentPhaseDead: React.Dispatch<React.SetStateAction<Player[]>>;
}
