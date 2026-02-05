import { AlertProps } from './AlertProps';
import { Player } from '../../Player';
import { Role } from '../../Role';

export interface RolesPoolProps {
    players: Player[];
    setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
    rolesPool: Role[];
    setRolesPool: React.Dispatch<React.SetStateAction<Role[]>>;
    setAlert: React.Dispatch<React.SetStateAction<AlertProps | undefined>>;
    getTextNeededRoles: () => string;
    getNumberNeededRoles: () => number;
    completePlayersForClassicPreset: (numPlayers: number) => void;
}