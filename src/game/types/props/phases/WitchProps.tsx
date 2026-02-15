import { Option } from '../../Option';
import { NeedToHavePreviousDeadProps } from './NeedToHavePreviousDeadProps';
import { NeedToUseAbilitiesProps } from './NeedToUseAbilitiesProps';

export interface WitchProps extends NeedToHavePreviousDeadProps, NeedToUseAbilitiesProps {
    options: Option[];
}
