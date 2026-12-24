import { createConfigurable } from '../../config';

export type ChoiceCardGroupSlot =
    | 'card'
    | 'content'
    | 'dot'
    | 'extra'
    | 'grid'
    | 'header'
    | 'input'
    | 'key'
    | 'label'
    | 'mark'
    | 'status';

export const {
    configure: configureChoiceCardGroup,
    useSlot: useChoiceCardGroupSlot,
} = createConfigurable<ChoiceCardGroupSlot>('ChoiceCardGroup');
