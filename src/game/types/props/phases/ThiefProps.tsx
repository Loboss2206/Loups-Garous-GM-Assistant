import { Option } from '../../Option';
import { Role } from '../../Role';
import { NeedToModifyPlayersProps } from './NeedToModifyPlayersProps';

export interface ThiefProps extends NeedToModifyPlayersProps {
    rolesPool: Role[];
    setRolesPool: React.Dispatch<React.SetStateAction<Role[]>>;
    options: Option[];
}