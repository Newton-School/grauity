import React from 'react';
import {
    SkeletonTableRowsProps,
    SkeletonTextProps,
} from 'ui/elements/Skeleton/types';
import { NSInline, NSSkeleton } from 'ui/index';

export default {
    title: 'Elements/NSSkeleton',
    component: NSSkeleton,
};

export const Text = (args: SkeletonTextProps) => <NSSkeleton.Text {...args} />;

Text.args = { lines: 3 };

export const Pulse = (args: SkeletonTextProps) => <NSSkeleton.Text {...args} />;

Pulse.args = { widths: ['40%', '100%', '80%'], animation: 'pulse' };

export const Avatar = () => <NSSkeleton.Avatar size="large" />;

export const Card = () => (
    <div style={{ maxWidth: 360 }}>
        <NSSkeleton.Card label="Loading project" />
    </div>
);

export const TableRows = (args: SkeletonTableRowsProps) => (
    <NSSkeleton.TableRows {...args} />
);

TableRows.args = { rows: 5, columns: 4 };

export const Composed = () => (
    <NSSkeleton label="Loading profile">
        <NSInline gap="16px">
            <NSSkeleton.Avatar />
            <NSSkeleton.Text lines={2} style={{ flex: 1 }} />
        </NSInline>
    </NSSkeleton>
);
