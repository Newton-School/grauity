import React from 'react';
import { Inline } from 'ui/elements/Layout';
import Skeleton from 'ui/elements/Skeleton';
import {
    SkeletonTableRowsProps,
    SkeletonTextProps,
} from 'ui/elements/Skeleton/types';

export default {
    title: 'Elements/Skeleton',
    component: Skeleton,
};

export const Text = (args: SkeletonTextProps) => <Skeleton.Text {...args} />;

Text.args = { lines: 3 };

export const Avatar = () => <Skeleton.Avatar size="large" />;

export const Card = () => (
    <div style={{ maxWidth: 360 }}>
        <Skeleton.Card label="Loading course" />
    </div>
);

export const TableRows = (args: SkeletonTableRowsProps) => (
    <Skeleton.TableRows {...args} />
);

TableRows.args = { rows: 5, columns: 4 };

export const Composed = () => (
    <Skeleton label="Loading profile">
        <Inline gap="16px">
            <Skeleton.Avatar />
            <Skeleton.Text lines={2} style={{ flex: 1 }} />
        </Inline>
    </Skeleton>
);
