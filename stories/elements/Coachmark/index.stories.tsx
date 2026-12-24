import React, { useState } from 'react';
import {
    CoachmarkFooterProps,
    CoachmarkProps,
    CoachmarkStep,
} from 'ui/elements/Coachmark';
import {
    NSButton,
    NSCard,
    NSCoachmark,
    NSInline,
    NSStack,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSCoachmark',
    component: NSCoachmark,
};

const steps: CoachmarkStep[] = [
    {
        target: '#coachmark-report',
        title: 'Your weekly report',
        content: 'It updates each Monday at 9:00 with the numbers of the week.',
        icon: 'growth-up',
        placement: 'bottom',
    },
    {
        target: '#coachmark-share',
        title: 'Share it',
        content: 'Send a link to anyone. They do not need an account.',
        icon: 'link',
        color: 'purple',
    },
    {
        target: '#coachmark-feature-flag',
        content: 'This step has no target, so the tour goes past it.',
    },
    {
        target: '#coachmark-export',
        title: 'Export the numbers',
        content: 'Get a CSV or a PDF. The file has the same filters.',
        icon: 'download',
        color: 'success',
        placement: 'bottom-end',
    },
];

const TourExample = ({
    children,
    ...args
}: Partial<CoachmarkProps> & {
    children?: React.ReactNode;
}) => {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <NSStack gap="24px" style={{ maxWidth: 640 }}>
            <NSInline>
                <NSButton
                    variant="secondary"
                    size="small"
                    onClick={() => setIsOpen(true)}
                >
                    Take the tour
                </NSButton>
            </NSInline>
            <NSInline justify="between">
                <NSCard id="coachmark-report" style={{ width: 260 }}>
                    <NSTypography variant="paragraph-sb-p2">
                        Week 51: 1,204 visits
                    </NSTypography>
                </NSCard>
                <NSInline>
                    <span id="coachmark-share">
                        <NSButton variant="secondary">Share</NSButton>
                    </span>
                    <span id="coachmark-export">
                        <NSButton>Export</NSButton>
                    </span>
                </NSInline>
            </NSInline>
            {children}
            <NSCoachmark
                steps={steps}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                {...args}
            />
        </NSStack>
    );
};

export const Component = () => <TourExample />;

export const StartsAtTheSecondStep = () => (
    <TourExample defaultActiveStep={1} />
);

export const WithMedia = () => (
    <TourExample
        showCloseButton
        showSkipButton={false}
        progress="text"
        width="320px"
        steps={[
            {
                ...steps[0],
                icon: undefined,
                media: (
                    <div
                        style={{
                            height: 132,
                            background:
                                'linear-gradient(135deg, var(--brand-300), var(--purple-500))',
                        }}
                    />
                ),
            },
            steps[1],
        ]}
    />
);

export const WithoutOverlay = () => (
    <TourExample
        showOverlay={false}
        progress="none"
        labels={{ skip: 'Not now', next: 'Show me' }}
    />
);

export const CustomFooter = () => (
    <TourExample
        renderFooter={({ activeStep, next, skip }: CoachmarkFooterProps) => (
            <NSInline justify="end" style={{ padding: 16 }}>
                <NSButton
                    size="small"
                    variant="text"
                    color="neutral"
                    onClick={skip}
                >
                    Stop the tour
                </NSButton>
                <NSButton size="small" color="purple" onClick={next}>
                    {`Continue after ${activeStep + 1}`}
                </NSButton>
            </NSInline>
        )}
    />
);
