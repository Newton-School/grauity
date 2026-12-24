import { createConfigurable } from '../../config';

export type StepperSlot =
    | 'bar'
    | 'compact'
    | 'compactText'
    | 'count'
    | 'segment'
    | 'stepButton'
    | 'stepNumber'
    | 'marker'
    | 'track';

export const { configure: configureStepper, useSlot: useStepperSlot } =
    createConfigurable<StepperSlot>('Stepper');
