import { createConfigurable } from '../../config';

export type SwitchSlot =
    | 'control'
    | 'input'
    | 'knob'
    | 'label'
    | 'row'
    | 'track';

export const { configure: configureSwitch, useSlot: useSwitchSlot } =
    createConfigurable<SwitchSlot>('Switch');
