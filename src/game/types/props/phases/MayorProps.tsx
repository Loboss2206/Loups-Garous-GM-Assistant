import { Player } from '../../Player';
import { NeedPlayersProps } from './NeedPlayersProps';

export interface MayorProps extends NeedPlayersProps {
    setMayor: (newMayor: Player) => void;
    title: string;
    description: string;
}