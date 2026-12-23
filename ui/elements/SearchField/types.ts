import { TextFieldProps } from '../Form/TextField';

export interface SearchFieldProps
    extends Omit<
        TextFieldProps,
        'name' | 'type' | 'inputMode' | 'value' | 'onChange' | 'adornments'
    > {
    name?: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    debounceDuration?: number;
    ariaLabel?: string;
}
