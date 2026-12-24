import { InputAdornments, TextFieldProps } from '../Form/TextField/types';
import { IconValue } from '../Icon';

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
    formatValue?: (value: number) => string;
    showStepButtons?: boolean;
    decreaseIcon?: IconValue;
    increaseIcon?: IconValue;
    decreaseLabel?: string;
    increaseLabel?: string;
    adornments?: Pick<InputAdornments, 'start'>;
}
