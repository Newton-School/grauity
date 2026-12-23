import React from 'react';
import { Grid } from 'ui/elements/Layout';
import StatTile from 'ui/elements/StatTile';
import { StatTileProps } from 'ui/elements/StatTile/types';

export default {
    title: 'Elements/StatTile',
    component: StatTile,
};

const Template = (args: StatTileProps) => (
    <div style={{ maxWidth: 280 }}>
        <StatTile {...args} />
    </div>
);

const defaultArgs: StatTileProps = {
    label: 'Active students',
    value: '1,204',
    change: { value: '12%', direction: 'up' },
    helperText: 'Compared with last week',
    icon: 'users',
    color: 'brand',
};

export const Component = Template.bind({});

Component.args = { ...defaultArgs };

export const Loading = Template.bind({});

Loading.args = { ...defaultArgs, isLoading: true };

export const NoValue = Template.bind({});

NoValue.args = { label: 'Average rating', helperText: 'No ratings yet' };

export const Group = () => (
    <Grid minColumnWidth="220px">
        <StatTile {...defaultArgs} />
        <StatTile
            label="Attendance"
            value="82%"
            change={{ value: '4%', direction: 'down' }}
            icon="check-circle"
            color="success"
        />
        <StatTile
            label="Backlogs"
            value={36}
            change={{ value: '9', direction: 'down', color: 'success' }}
            icon="exclamation-triangle"
            color="warning"
        />
        <StatTile
            label="Placement offers"
            value={148}
            change={{ value: '0%', direction: 'flat' }}
        />
    </Grid>
);

export const Clickable = Template.bind({});

Clickable.args = { ...defaultArgs, onClick: () => {} };
