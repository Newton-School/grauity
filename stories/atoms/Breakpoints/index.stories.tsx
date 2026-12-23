import React from 'react';
import Table from 'ui/elements/Table';
import { BREAKPOINTS, media } from 'ui/foundations';

import TokenBlock from '../../helper-components/TokenBlock';

export default {
    title: 'Atoms/Breakpoints',
    tags: ['!autodocs'],
};

const NAMES = Object.keys(BREAKPOINTS) as (keyof typeof BREAKPOINTS)[];

export const Breakpoints = () => (
    <Table
        columns={[
            { key: 'name', display: 'Name', align: 'left' },
            { key: 'width', display: 'Last width', align: 'left' },
            { key: 'upTo', display: 'media.upTo(name)', align: 'left' },
            { key: 'above', display: 'media.above(name)', align: 'left' },
        ]}
        rows={NAMES.map((name) => ({
            name: { display: name },
            width: { display: `${BREAKPOINTS[name]}px` },
            upTo: {
                render: () => <TokenBlock copy>{media.upTo(name)}</TokenBlock>,
            },
            above: {
                render: () => <TokenBlock copy>{media.above(name)}</TokenBlock>,
            },
        }))}
        borderAround={false}
        highlightHeaders={false}
        borderVertical={false}
    />
);
