import { Player } from '../../Player';
import { Role } from '../../Role';

type Item = Player | Role;
export interface ChoiceDisplayProps {
    items: Item[];
    functionOnSelect: (item: Item | null) => void;
    selectedItem?: Item | Item[];
    displayDoNothingItem?: boolean;
    textDoNothing?: string;
}