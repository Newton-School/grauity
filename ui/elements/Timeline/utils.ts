import React from 'react';

import {
    TimelineEntry,
    TimelineItemData,
    TimelineItemProps,
    TimelineStatus,
} from './types';

const REACHED: TimelineStatus[] = ['completed', 'current', 'failed'];

export const getEntries = (
    items: TimelineItemData[] = [],
    children?: React.ReactNode
): TimelineEntry[] => [
    ...items.map(({ content, id, ...item }, index) => ({
        ...item,
        children: content,
        entryKey: String(id ?? index),
    })),
    ...React.Children.toArray(children)
        .filter(React.isValidElement<TimelineItemProps>)
        .map((child) => ({ ...child.props, entryKey: String(child.key) })),
];

export const splitEntry = (entry: TimelineItemProps | TimelineEntry) => {
    const {
        title,
        description,
        timestamp,
        dateTime,
        status,
        statusLabel,
        attachments,
        children,
        icon,
        color,
        marker,
        details,
        ...others
    } = entry;
    const rest = { ...others };
    delete rest.track;
    delete (rest as Partial<TimelineEntry>).entryKey;

    return {
        body: {
            title,
            description,
            timestamp,
            dateTime,
            status,
            statusLabel,
            attachments,
            children,
        },
        node: { title, status, icon, color, marker, details },
        rest,
    };
};

export const getProgressIndex = (entries: TimelineEntry[]) =>
    entries.reduce(
        (last, { status }, index) => (REACHED.includes(status) ? index : last),
        -1
    );

export const getStartIndex = (entries: TimelineEntry[]) => {
    const currentIndex = entries.findIndex(
        ({ status }) => status === 'current'
    );
    return currentIndex === -1 ? 0 : currentIndex;
};

export const getTrackIds = ({ track }: Pick<TimelineEntry, 'track'>) =>
    [track ?? []].flat();
