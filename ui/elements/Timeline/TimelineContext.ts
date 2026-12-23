import { createContext } from 'react';

import { TimelineContextValue } from './types';

export const TimelineContext = createContext<TimelineContextValue>({
    orientation: 'vertical',
    size: 'medium',
});
