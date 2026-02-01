import { Option } from '../../Option';

export interface OptionsManagerProps {
    options: Option[];
    setOptions: React.Dispatch<React.SetStateAction<Option[]>>;
}