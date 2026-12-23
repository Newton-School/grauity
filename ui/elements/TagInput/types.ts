import { TextFieldProps } from '../Form/TextField';

export interface TagInputProps
    extends Omit<
        TextFieldProps,
        | 'type'
        | 'value'
        | 'onChange'
        | 'pattern'
        | 'min'
        | 'max'
        | 'step'
        | 'adornments'
    > {
    value?: string[];
    defaultValue?: string[];
    onChange?: (tags: string[]) => void;
    maxTags?: number;
    validateTag?: (tag: string, tags: string[]) => string | undefined;
}
