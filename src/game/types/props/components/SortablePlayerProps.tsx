import { Player } from "../../Player";
import { Role } from "../../Role";

export interface SortablePlayerProps {
    p: Player;
    updatePlayer: (id: string, data: Partial<Player>) => void;
    getRolesPoolWithoutRolesAlreadyChosen: () => Role[];
    removePlayer: (id: string) => void;
}