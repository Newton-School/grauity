import React from 'react';
import { NS_BREAKPOINTS, nsMedia, NSTable } from 'ui/index';

import TokenBlock from '../../helper-components/TokenBlock';

export default {
    title: 'Atoms/Breakpoints',
    tags: ['!autodocs'],
};

const NAMES = Object.keys(NS_BREAKPOINTS) as (keyof typeof NS_BREAKPOINTS)[];

export const Breakpoints = () => (
    <NSTable
        columns={[
            { key: 'name', display: 'Name', align: 'left' },
            { key: 'width', display: 'Last width', align: 'left' },
            { key: 'upTo', display: 'media.upTo(name)', align: 'left' },
            { key: 'above', display: 'media.above(name)', align: 'left' },
        ]}
        rows={NAMES.map((name) => ({
            name: { display: name },
            width: { display: `${NS_BREAKPOINTS[name]}px` },
            upTo: {
                render: () => (
                    <TokenBlock copy>{nsMedia.upTo(name)}</TokenBlock>
                ),
            },
            above: {
                render: () => (
                    <TokenBlock copy>{nsMedia.above(name)}</TokenBlock>
                ),
            },
        }))}
        borderAround={false}
        highlightHeaders={false}
        borderVertical={false}
    />
);
