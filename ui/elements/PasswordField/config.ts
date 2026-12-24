import { createConfigurable } from '../../config';

export type PasswordFieldSlot =
    | 'meter'
    | 'requirement'
    | 'requirementMark'
    | 'requirements'
    | 'segment'
    | 'strength'
    | 'strengthLabel';

export const {
    configure: configurePasswordField,
    useSlot: usePasswordFieldSlot,
} = createConfigurable<PasswordFieldSlot>('PasswordField');
