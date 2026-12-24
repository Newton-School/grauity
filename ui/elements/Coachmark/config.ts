import { createConfigurable } from '../../config';

export type CoachmarkSlot =
    | 'arrow'
    | 'close'
    | 'content'
    | 'footer'
    | 'main'
    | 'media'
    | 'text'
    | 'title'
    | 'highlight'
    | 'layer'
    | 'progress'
    | 'progressDot';

export const { configure: configureCoachmark, useSlot: useCoachmarkSlot } =
    createConfigurable<CoachmarkSlot>('Coachmark');
