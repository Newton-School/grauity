import { createContext } from 'react';

import { getMoreAttachmentsText, MAX_VISIBLE_ATTACHMENTS } from './constants';
import { TimelineContextValue } from './types';

export const TimelineContext = createContext<TimelineContextValue>({
    orientation: 'vertical',
    size: 'medium',
    timestampPosition: 'inline',
    completedColor: 'success',
    maxVisibleAttachments: MAX_VISIBLE_ATTACHMENTS,
    moreAttachmentsText: getMoreAttachmentsText,
    lessAttachmentsText: 'Show less',
    detailsLabel: 'Details',
});
