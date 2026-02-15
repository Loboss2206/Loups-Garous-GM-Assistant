import { Option } from '../../Option';
import { NeedToKillProps } from './NeedToKillProps';

export interface VoteProps extends NeedToKillProps {
    options: Option[];
}
