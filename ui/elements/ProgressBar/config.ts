import { createConfigurable } from '../../config';

export type ProgressBarSlot =
    | 'buffer'
    | 'fill'
    | 'goal'
    | 'header'
    | 'legend'
    | 'legendItem'
    | 'milestone'
    | 'milestoneLabel'
    | 'part'
    | 'ring'
    | 'ringContent'
    | 'ringTrack'
    | 'ringValue'
    | 'segment'
    | 'track'
    | 'value';

export const { configure: configureProgressBar, useSlot: useProgressBarSlot } =
    createConfigurable<ProgressBarSlot>('ProgressBar');
