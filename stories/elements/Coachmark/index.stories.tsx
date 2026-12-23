import React, { useState } from 'react';
import Button from 'ui/elements/Button';
import Coachmark, {
    CoachmarkProps,
    CoachmarkStep,
} from 'ui/elements/Coachmark';

export default {
    title: 'Elements/Coachmark',
    component: Coachmark,
};

const steps: CoachmarkStep[] = [
    {
        target: '#coachmark-problem',
        title: 'Read the problem',
        content:
            'The statement, the limits and the examples stay on this side.',
        placement: 'right',
    },
    {
        target: '#coachmark-run',
        title: 'Test before you submit',
        content: 'Run your code on the sample cases as often as you want.',
    },
    {
        target: '#coachmark-feature-flag',
        content: 'This step has no target, so the tour goes past it.',
    },
    {
        target: '#coachmark-submit',
        title: 'Submit when you are ready',
        content: 'Hidden tests also run. You see your score in a few seconds.',
        placement: 'left',
    },
];

const TourExample = (args: Partial<CoachmarkProps>) => {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <div style={{ display: 'grid', gap: 24, maxWidth: 720 }}>
            <Button
                variant="secondary"
                size="small"
                onClick={() => setIsOpen(true)}
            >
                Take the tour
            </Button>
            <div
                id="coachmark-problem"
                style={{
                    width: 280,
                    padding: 16,
                    color: 'var(--text-emphasis-primary-default, #16191d)',
                    fontFamily: 'var(--font-family)',
                }}
            >
                Two Sum. Return the positions of two numbers that add up to the
                target.
            </div>
            <div style={{ display: 'flex', gap: 12, marginLeft: 'auto' }}>
                <span id="coachmark-run">
                    <Button variant="secondary">Run code</Button>
                </span>
                <span id="coachmark-submit">
                    <Button>Submit</Button>
                </span>
            </div>
            <Coachmark
                steps={steps}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                {...args}
            />
        </div>
    );
};

export const Component = () => <TourExample />;

export const StartsAtTheSecondStep = () => <TourExample defaultStepIndex={1} />;
