import React from 'react';
import { NSStatGroup, NSStatTile } from 'ui/index';

export default {
    title: 'Elements/NSStatGroup',
    component: NSStatGroup,
};

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const toMoney = (value: number) => `$${value.toLocaleString('en-US')}`;

export const Joined = () => (
    <NSStatGroup variant="joined" ariaLabel="This week">
        <NSStatTile
            label="Revenue"
            value="$48,210"
            change={{ value: '12.4%', direction: 'up' }}
            trend={[31000, 36000, 34000, 41000, 39000, 46000, 48210]}
            trendLabels={DAYS}
            formatTrendValue={toMoney}
        />
        <NSStatTile
            label="Orders"
            value="1,204"
            change={{ value: '8.1%', direction: 'up' }}
            color="purple"
            trendType="bars"
            trend={[820, 910, 760, 1010, 1100, 980, 1204]}
            trendLabels={DAYS}
            formatTrendValue={(value) => value.toLocaleString('en-US')}
        />
        <NSStatTile
            label="Refunds"
            value="14"
            change={{ value: '3', direction: 'down', color: 'success' }}
            color="success"
            trendType="dots"
            trend={[24, 21, 22, 18, 19, 16, 14]}
            trendLabels={DAYS}
            formatTrendValue={(value) => value}
        />
    </NSStatGroup>
);
