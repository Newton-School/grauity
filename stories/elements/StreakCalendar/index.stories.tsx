import React from 'react';
import StreakCalendar, {
    StreakCalendarProps,
    StreakDay,
} from 'ui/elements/StreakCalendar';

export default {
    title: 'Elements/StreakCalendar',
    component: StreakCalendar,
};

const Template = (args: StreakCalendarProps) => <StreakCalendar {...args} />;

const END_DATE = '2026-12-24';

const days: StreakDay[] = Array.from({ length: 365 }, (_, index) => {
    const date = new Date(Date.UTC(2026, 11, 24 - index))
        .toISOString()
        .slice(0, 10);
    const count = index % 11 > 7 ? 0 : (index * 7) % 13;
    return { date, count, level: Math.ceil(count / 3) };
});

const defaultArgs: StreakCalendarProps = {
    days,
    endDate: END_DATE,
    today: END_DATE,
};

export const Component = Template.bind({});

Component.args = { ...defaultArgs };

export const OneSemester = Template.bind({});

OneSemester.args = {
    ...defaultArgs,
    startDate: '2026-08-01',
    weekStartsOn: 1,
};

export const Week = Template.bind({});

Week.args = { ...defaultArgs, variant: 'week' };

export const NoActivity = Template.bind({});

NoActivity.args = { ...defaultArgs, days: [], startDate: '2026-10-01' };
