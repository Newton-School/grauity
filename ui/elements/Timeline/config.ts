import { createConfigurable } from '../../config';

export type TimelineSlot =
    | 'attachment'
    | 'attachmentIcon'
    | 'attachments'
    | 'card'
    | 'connector'
    | 'content'
    | 'details'
    | 'dial'
    | 'dot'
    | 'extra'
    | 'footer'
    | 'header'
    | 'item'
    | 'legend'
    | 'list'
    | 'marker'
    | 'moreAttachments'
    | 'node'
    | 'panel'
    | 'path'
    | 'rail'
    | 'scale'
    | 'station'
    | 'text'
    | 'time';

export const { configure: configureTimeline, useSlot: useTimelineSlot } =
    createConfigurable<TimelineSlot>('Timeline');
