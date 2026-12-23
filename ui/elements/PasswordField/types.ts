import { TextFieldProps } from '../Form/TextField';

export interface PasswordFieldProps
    extends Omit<
        TextFieldProps,
        'type' | 'inputMode' | 'value' | 'onChange' | 'adornments'
    > {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
}
