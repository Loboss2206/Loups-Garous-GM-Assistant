import { NeedToModifyPlayersProps } from './NeedToModifyPlayersProps';
import { Role } from '../../Role';

export interface ThiefProps extends NeedToModifyPlayersProps {
    rolesPool: Role[];
    setRolesPool: React.Dispatch<React.SetStateAction<Role[]>>;
}