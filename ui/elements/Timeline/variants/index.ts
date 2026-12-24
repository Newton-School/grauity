import React from 'react';

import { TimelineVariant, TimelineVariantProps } from '../types';
import TimelineMetro from './TimelineMetro';
import TimelineOrbit from './TimelineOrbit';
import TimelineRiver from './TimelineRiver';
import TimelineRuler from './TimelineRuler';
import TimelineTunnel from './TimelineTunnel';

export const TIMELINE_VARIANTS: Record<
    Exclude<TimelineVariant, 'line'>,
    React.ComponentType<TimelineVariantProps>
> = {
    river: TimelineRiver,
    metro: TimelineMetro,
    orbit: TimelineOrbit,
    tunnel: TimelineTunnel,
    ruler: TimelineRuler,
};

export const PAGED_VARIANTS: TimelineVariant[] = ['line', 'river', 'metro'];
