import { InputAdornments, TextFieldProps } from '../Form/TextField/types';

export interface NumberFieldProps
    extends Omit<
        TextFieldProps,
        | 'type'
        | 'inputMode'
        | 'pattern'
        | 'maxLength'
        | 'shouldEnforceMaxLength'
        | 'value'
        | 'onChange'
        | 'adornments'
    > {
    value?: number | null;
    defaultValue?: number | null;
    onChange?: (value: number | null) => void;
    min?: number;
    max?: number;
    step?: number;
    adornments?: Pick<InputAdornments, 'start'>;
}
