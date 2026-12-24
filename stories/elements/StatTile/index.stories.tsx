import React from 'react';
import { StatTileProps } from 'ui/elements/StatTile/types';
import { NSGrid, NSProgressBar, NSStatTile } from 'ui/index';

export default {
    title: 'Elements/NSStatTile',
    component: NSStatTile,
};

const Template = (args: StatTileProps) => (
    <div style={{ maxWidth: 300 }}>
        <NSStatTile {...args} />
    </div>
);

const defaultArgs: StatTileProps = {
    label: 'Revenue',
    value: '$48,210',
    change: { value: '12.4%', direction: 'up' },
    helpMessage: 'vs last month',
    icon: 'growth-up',
    color: 'brand',
    trend: [22, 26, 24, 31, 29, 36, 34, 41, 39, 48],
};

export const Component = Template.bind({});

Component.args = { ...defaultArgs };

export const Loading = Template.bind({});

Loading.args = { ...defaultArgs, loading: true };

export const NoValue = Template.bind({});

NoValue.args = { label: 'Average rating', helpMessage: 'No ratings yet' };

export const Group = () => (
    <NSGrid minColumnWidth="220px">
        <NSStatTile {...defaultArgs} />
        <NSStatTile
            label="New customers"
            value="1,204"
            change={{ value: '8.1%', direction: 'up' }}
            helpMessage="vs last month"
            icon="users"
            color="purple"
            trend={[12, 18, 14, 22, 28, 25, 33, 30, 38, 42]}
        />
        <NSStatTile
            label="Open tickets"
            value={36}
            change={{ value: '9', direction: 'down', color: 'success' }}
            helpMessage="since Monday"
            icon="message"
            color="success"
            trend={[60, 58, 61, 52, 54, 47, 49, 41, 38, 36]}
        />
        <NSStatTile
            label="Refund rate"
            value="2.8%"
            change={{ value: '0.6%', direction: 'up', color: 'error' }}
            helpMessage="vs last month"
            icon="exclamation-triangle"
            color="warning"
            trend={[14, 15, 13, 16, 15, 19, 18, 22, 21, 26]}
        />
    </NSGrid>
);

export const WithCustomChart = Template.bind({});

WithCustomChart.args = {
    label: 'Storage',
    value: '68 GB',
    helpMessage: 'of 100 GB used',
    icon: 'database',
    color: 'purple',
    chart: <NSProgressBar ariaLabel="Storage" value={68} color="purple" />,
};

export const Clickable = Template.bind({});

Clickable.args = { ...defaultArgs, onClick: () => {} };

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const toMoney = (value: number) => `$${value.toLocaleString('en-US')}`;

export const TrendTypes = () => (
    <NSGrid minColumnWidth="240px">
        <NSStatTile
            label="Sales"
            value="$4,820"
            change={{ value: '12%', direction: 'up' }}
            helpMessage="this week"
            trend={[3100, 3600, 3300, 4100, 3900, 4600, 4820]}
            previousTrend={[2900, 3000, 3200, 3100, 3500, 3700, 3600]}
            trendLabels={DAYS}
            formatTrendValue={toMoney}
        />
        <NSStatTile
            label="Orders"
            value="184"
            helpMessage="Sunday"
            color="purple"
            trendType="bars"
            trend={[120, 146, 98, 160, 172, 150, 184]}
            trendGoal={{ value: 140, label: 'Goal 140' }}
            trendLabels={DAYS}
            formatTrendValue={(value) => value}
        />
        <NSStatTile
            label="Visitors"
            value="2,310"
            helpMessage="today"
            color="success"
            trendType="dots"
            trend={[8, 11, 9, 14, 18, 16, 22, 19, 26, 24, 30, 27, 34, 31]}
        />
        <NSStatTile
            label="Net change"
            value="+18"
            helpMessage="this week"
            trendType="change"
            trend={[12, -6, 8, 14, -10, -4, 18]}
            trendLabels={DAYS}
            formatTrendValue={(value) => (value > 0 ? `+${value}` : `${value}`)}
        />
    </NSGrid>
);

export const ChartPositions = () => (
    <NSGrid minColumnWidth="280px" align="start">
        <NSStatTile {...defaultArgs} chartPosition="bottom" />
        <NSStatTile {...defaultArgs} chartPosition="side" icon={null} />
        <NSStatTile
            {...defaultArgs}
            chartPosition="backdrop"
            trendHeight={72}
        />
    </NSGrid>
);

export const Sizes = () => (
    <NSGrid minColumnWidth="260px" align="start">
        <NSStatTile {...defaultArgs} size="small" iconPosition="left" />
        <NSStatTile {...defaultArgs} size="medium" />
        <NSStatTile {...defaultArgs} size="large" />
    </NSGrid>
);
