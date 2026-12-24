import { createConfigurable } from '../../config';

export type SegmentedControlSlot =
    | 'segment'
    | 'segmentContent'
    | 'segmentIndicator'
    | 'segmentInput'
    | 'segmentLabel';

export const {
    configure: configureSegmentedControl,
    useSlot: useSegmentedControlSlot,
} = createConfigurable<SegmentedControlSlot>('SegmentedControl');
