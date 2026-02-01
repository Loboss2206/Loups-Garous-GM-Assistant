import { NeedPlayersProps } from './NeedPlayersProps';
import { Player } from '../../Player';

export interface MayorProps extends NeedPlayersProps {
    setMayor: (newMayor: Player) => void;
    title: string;
    description: string;
}