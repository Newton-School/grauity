import React, { useState } from 'react';
import { TextDiffProps } from 'ui/elements/TextDiff/types';
import { NSStack, NSTextDiff, NSTypography } from 'ui/index';

export default {
    title: 'Elements/NSTextDiff',
    component: NSTextDiff,
};

const BEFORE =
    'We are writing to let you know that the office will be closed on Friday. Please make sure to finish your open tasks before that. If you have any questions, do not hesitate to contact us.';
const AFTER =
    'The office is closed on Friday. Please finish your open tasks before Thursday evening. If you have questions, contact us.';

const CODE_BEFORE = `export const getTotal = (items) => {
    let total = 0;
    for (const item of items) {
        total = total + item.price;
    }
    return total;
};
`;
const CODE_AFTER = `export const getTotal = (items = []) => {
    const total = items.reduce(
        (sum, item) => sum + item.price * item.count,
        0
    );
    return total;
};
`;

const Frame = ({ children }: { children: React.ReactNode }) => (
    <div style={{ maxWidth: 640 }}>{children}</div>
);

const Template = (args: TextDiffProps) => (
    <Frame>
        <NSTextDiff {...args} />
    </Frame>
);

export const Component = Template.bind({});

Component.args = {
    before: BEFORE,
    after: AFTER,
    title: 'Suggested changes',
    granularity: 'word',
    layout: 'inline',
};

export const Review = () => {
    const [text, setText] = useState(BEFORE);

    return (
        <Frame>
            <NSStack gap="16px">
                <NSTextDiff
                    title="Shorter version"
                    before={BEFORE}
                    after={AFTER}
                    isReviewable
                    onDecisionsChange={(_, result) => setText(result.text)}
                />
                <NSTypography
                    variant="paragraph-md-p3"
                    color="var(--text-emphasis-secondary-default, #5b6271)"
                >
                    {text}
                </NSTypography>
            </NSStack>
        </Frame>
    );
};

export const Lines = () => (
    <Frame>
        <NSTextDiff
            title="total.js"
            before={CODE_BEFORE}
            after={CODE_AFTER}
            granularity="line"
            isReviewable
        />
    </Frame>
);

export const Split = () => (
    <div style={{ maxWidth: 960 }}>
        <NSStack gap="24px">
            <NSTextDiff
                title="Announcement"
                before={BEFORE}
                after={AFTER}
                layout="split"
            />
            <NSTextDiff
                title="total.js"
                before={CODE_BEFORE}
                after={CODE_AFTER}
                granularity="line"
                layout="split"
            />
        </NSStack>
    </div>
);

export const NoChanges = () => (
    <Frame>
        <NSTextDiff before="The same text" after="The same text" />
    </Frame>
);
