import { Player } from '../../Player';
import { NeedPlayersProps } from './NeedPlayersProps';

export interface NeedToModifyPlayersProps extends NeedPlayersProps {
    setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
}
