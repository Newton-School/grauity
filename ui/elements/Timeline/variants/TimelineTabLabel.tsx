import React from 'react';

import VisuallyHidden from '../../VisuallyHidden';
import { TIMELINE_STATUS_LABELS } from '../constants';
import { TimelineEntry } from '../types';

interface TimelineTabLabelProps {
    entry: TimelineEntry;
    position: number;
}

const TimelineTabLabel = ({ entry, position }: TimelineTabLabelProps) => {
    const { title, timestamp, status, statusLabel } = entry;

    return (
        <VisuallyHidden>
            {title ?? timestamp ?? position + 1}{' '}
            {statusLabel ?? TIMELINE_STATUS_LABELS[status]}
        </VisuallyHidden>
    );
};

export default TimelineTabLabel;
