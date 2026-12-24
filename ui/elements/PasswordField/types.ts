import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { TextFieldProps } from '../Form/TextField';
import { IconValue } from '../Icon';
import { type PasswordFieldSlot } from './config';

export interface PasswordStrength {
    score: number;
    label: string;
    color?: ComponentColor;
}

export interface PasswordRequirement {
    label: string;
    test: (value: string) => boolean;
}

export interface PasswordFieldProps
    extends Omit<
            TextFieldProps,
            'type' | 'inputMode' | 'value' | 'onChange' | 'adornments'
        >,
        SlotProps<PasswordFieldSlot> {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    showIcon?: IconValue;
    hideIcon?: IconValue;
    toggleLabel?: string;
    getStrength?: (value: string) => PasswordStrength;
    maxStrength?: number;
    strengthLabel?: string;
    requirements?: PasswordRequirement[];
    requirementMetLabel?: string;
    requirementNotMetLabel?: string;
}
