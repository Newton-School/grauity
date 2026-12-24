import { type SlotProps } from '../../config';
import { TextFieldProps } from '../Form/TextField';
import { IconValue } from '../Icon';
import { type SearchFieldSlot } from './config';

export interface SearchFieldProps
    extends Omit<
            TextFieldProps,
            'name' | 'type' | 'inputMode' | 'value' | 'onChange' | 'adornments'
        >,
        SlotProps<SearchFieldSlot> {
    name?: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    debounceDuration?: number;
    icon?: IconValue;
    clearIcon?: IconValue;
    clearLabel?: string;
    loading?: boolean;
    loadingLabel?: string;
    shortcut?: string[];
    ariaLabel?: string;
}
