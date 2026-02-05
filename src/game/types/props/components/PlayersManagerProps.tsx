import { Player } from '../../Player';
import { Role } from '../../Role';

export interface PlayersManagerProps {
    players: Player[];
    setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
    rolesPool: Role[];
    addPlayer: (name: string) => void;
}