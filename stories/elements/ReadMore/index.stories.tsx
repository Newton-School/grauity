import React from 'react';
import { ReadMoreProps, ReadMoreToggleProps } from 'ui/elements/ReadMore/types';
import { NSButton, NSReadMore } from 'ui/index';

export default {
    title: 'Elements/NSReadMore',
    component: NSReadMore,
};

const LONG_TEXT =
    'The harbour opened in 1886 and grew with the railway. Ships brought timber, salt and grain, and the warehouses along the water filled up each spring. After the last crane stopped in 1974, the city turned the halls into studios, a market and a small museum. Today the old rails still cross the square, and the clock on the customs house still runs four minutes late.';

const Template = (args: ReadMoreProps) => (
    <div style={{ maxWidth: 380 }}>
        <NSReadMore {...args} />
    </div>
);

export const Component = Template.bind({});
Component.args = { children: LONG_TEXT, lines: 3 };

export const ExpandedAtFirst = Template.bind({});
ExpandedAtFirst.args = { children: LONG_TEXT, defaultExpanded: true };

export const ShortText = Template.bind({});
ShortText.args = { children: 'The harbour opened in 1886.' };

export const WithoutFade = Template.bind({});
WithoutFade.args = {
    children: LONG_TEXT,
    lines: 2,
    showFade: false,
    moreText: 'Show the full story',
    moreIcon: null,
    color: 'neutral',
};

export const CustomToggle = Template.bind({});
CustomToggle.args = {
    children: LONG_TEXT,
    lines: 4,
    renderToggle: ({ isExpanded, toggle, contentId }: ReadMoreToggleProps) => (
        <NSButton
            variant="secondary"
            color="neutral"
            size="small"
            aria-expanded={isExpanded}
            aria-controls={contentId}
            onClick={toggle}
        >
            {isExpanded ? 'Close' : 'Open the article'}
        </NSButton>
    ),
};
