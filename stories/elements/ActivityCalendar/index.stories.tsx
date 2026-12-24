import React, { useState } from 'react';
import {
    ActivityCalendarProps,
    ActivityDay,
} from 'ui/elements/ActivityCalendar';
import { NSActivityCalendar } from 'ui/index';

export default {
    title: 'Elements/NSActivityCalendar',
    component: NSActivityCalendar,
};

const Template = (args: ActivityCalendarProps) => (
    <NSActivityCalendar {...args} />
);

const END_DATE = '2026-12-24';

const getCount = (index: number) => {
    const wave = Math.sin(index / 17) * 4 + Math.cos(index / 5.3) * 3 + 3;
    const isQuiet = (index * 37) % 11 < 3;
    return isQuiet ? 0 : Math.max(0, Math.round(wave));
};

const days: ActivityDay[] = Array.from({ length: 365 }, (_, index) => {
    const date = new Date(Date.UTC(2026, 11, 24 - index))
        .toISOString()
        .slice(0, 10);
    const count = getCount(index);
    return { date, count, level: Math.ceil(count / 2.5) };
});

const defaultArgs: ActivityCalendarProps = {
    days,
    endDate: END_DATE,
    today: END_DATE,
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const CustomColorAndLabels = Template.bind({});
CustomColorAndLabels.args = {
    ...defaultArgs,
    startDate: '2026-07-01',
    weekStartsOn: 1,
    color: 'purple',
    size: 'large',
    labels: {
        less: 'Quiet',
        more: 'Busy',
        getCount: (count: number) => `${count} orders`,
    },
    footer: '1,204 orders in six months',
};

export const GridOnly = Template.bind({});
GridOnly.args = {
    ...defaultArgs,
    startDate: '2026-09-01',
    size: 'small',
    color: 'brand',
    showLegend: false,
    showMonthLabels: false,
    showWeekdayLabels: false,
};

const weekDays: ActivityDay[] = [
    { date: '2026-12-20', level: 0 },
    { date: '2026-12-21', level: 2 },
    { date: '2026-12-22', level: 4 },
    { date: '2026-12-23', level: 1 },
    { date: '2026-12-24', level: 3 },
];

const WeekTemplate = (args: ActivityCalendarProps) => (
    <div style={{ maxWidth: 380 }}>
        <NSActivityCalendar {...args} style={{ width: '100%' }} />
    </div>
);

export const Week = WeekTemplate.bind({});
Week.args = { ...defaultArgs, days: weekDays, variant: 'week' };

export const WeekWithCustomIcon = WeekTemplate.bind({});
WeekWithCustomIcon.args = {
    ...Week.args,
    activeIcon: 'fire-filled',
    color: 'warning',
    size: 'large',
    footer: '4 days in a row',
};

export const SelectADay = () => {
    const [day, setDay] = useState<ActivityDay | null>(null);
    return (
        <NSActivityCalendar
            {...defaultArgs}
            startDate="2026-08-01"
            onDayClick={setDay}
            renderTooltip={({ count }, label) => (
                <>
                    <strong>{count ?? 0}</strong> {label}
                </>
            )}
            footer={day ? `Selected: ${day.date}` : 'Select a day'}
        />
    );
};

export const NoActivity = Template.bind({});
NoActivity.args = { ...defaultArgs, days: [], startDate: '2026-10-01' };

export const WithoutEntrance = Template.bind({});
WithoutEntrance.args = { ...defaultArgs, shouldAnimateOnMount: false };
