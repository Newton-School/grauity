import { createConfigurable } from '../../config';

export type ActivityCalendarSlot =
    | 'cell'
    | 'day'
    | 'footer'
    | 'grid'
    | 'gridScroll'
    | 'legend'
    | 'legendText'
    | 'month'
    | 'week'
    | 'weekDay'
    | 'weekMark'
    | 'weekdayLabel';

export const {
    configure: configureActivityCalendar,
    useSlot: useActivityCalendarSlot,
} = createConfigurable<ActivityCalendarSlot>('ActivityCalendar');
