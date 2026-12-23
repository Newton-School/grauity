import React from 'react';
import Table, { TableProps } from 'ui/elements/Table';

import complexArgs from './complexArgs';
import simpleArgs from './simpleArgs';

export default {
    title: 'Elements/Table',
    component: Table,
};

const Template = (args: TableProps) => <Table {...args} />;

export const Component = Template.bind({});
Component.args = {
    ...simpleArgs,
};

export const ComplexRowsAndColumns = Template.bind({});
ComplexRowsAndColumns.args = {
    ...complexArgs,
};

export const Loading = Template.bind({});
Loading.args = {
    ...simpleArgs,
    loading: true,
};

export const Empty = Template.bind({});
Empty.args = {
    ...simpleArgs,
    rows: [],
    emptyState: 'No results',
};

const ScrollTemplate = (args: TableProps) => (
    <div style={{ width: '320px', height: '180px' }}>
        <Table {...args} />
    </div>
);

export const ScrollableWithStickyHeader = ScrollTemplate.bind({});
ScrollableWithStickyHeader.args = {
    ...simpleArgs,
    ariaLabel: 'Students',
    isScrollable: true,
    hasStickyHeader: true,
    style: { minWidth: '600px' },
};
