import { NeedPlayersProps } from './NeedPlayersProps';
import { Player } from '../../Player';

export interface NeedToModifyPlayersProps extends NeedPlayersProps {
    setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
}
