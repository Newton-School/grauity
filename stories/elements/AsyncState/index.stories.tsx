import React, { useState } from 'react';
import AsyncState from 'ui/elements/AsyncState';
import { AsyncStateProps } from 'ui/elements/AsyncState/types';
import Button from 'ui/elements/Button';
import EmptyState from 'ui/elements/EmptyState';
import { Inline, Stack } from 'ui/elements/Layout';
import Skeleton from 'ui/elements/Skeleton';
import Typography from 'ui/elements/Typography';

export default {
    title: 'Elements/AsyncState',
    component: AsyncState,
};

const Assignments = () => (
    <Stack gap="8px">
        <Typography variant="paragraph-md-p2">Binary search</Typography>
        <Typography variant="paragraph-md-p2">Merge sort</Typography>
        <Typography variant="paragraph-md-p2">Dynamic programming</Typography>
    </Stack>
);

const Template = (args: AsyncStateProps) => (
    <AsyncState {...args}>
        <Assignments />
    </AsyncState>
);

export const Component = Template.bind({});

Component.args = { isLoading: false, isRefreshing: false, isEmpty: false };

export const Loading = Template.bind({});

Loading.args = { isLoading: true };

export const LoadingWithSkeleton = Template.bind({});

LoadingWithSkeleton.args = {
    isLoading: true,
    skeleton: <Skeleton.Text lines={3} />,
};

export const ErrorWithRetry = Template.bind({});

ErrorWithRetry.args = {
    error: 'Network error',
    errorTitle: 'We could not load the assignments',
    onRetry: () => {},
};

export const Empty = Template.bind({});

Empty.args = {
    isEmpty: true,
    emptyState: (
        <EmptyState
            title="No assignments yet"
            description="Your mentor adds assignments after the first class."
        />
    ),
};

export const Refreshing = Template.bind({});

Refreshing.args = { isRefreshing: true };

type Step = 'content' | 'loading' | 'error' | 'empty' | 'refreshing';

const STEPS: Step[] = ['content', 'loading', 'error', 'empty', 'refreshing'];

export const Playground = () => {
    const [step, setStep] = useState<Step>('content');

    return (
        <Stack gap="24px">
            <Inline>
                {STEPS.map((name) => (
                    <Button
                        key={name}
                        size="small"
                        variant={name === step ? 'primary' : 'tertiary'}
                        onClick={() => setStep(name)}
                    >
                        {name}
                    </Button>
                ))}
            </Inline>
            <AsyncState
                isLoading={step === 'loading'}
                isRefreshing={step === 'refreshing'}
                isEmpty={step === 'empty'}
                error={step === 'error'}
                onRetry={() => setStep('loading')}
            >
                <Assignments />
            </AsyncState>
        </Stack>
    );
};
