import { NeedToHavePreviousDeadProps } from './NeedToHavePreviousDeadProps';
import { NeedToUseAbilitiesProps } from './NeedToUseAbilitiesProps';
import { Option } from '../../Option';

export interface WitchProps extends NeedToHavePreviousDeadProps, NeedToUseAbilitiesProps {
    options: Option[];
}
