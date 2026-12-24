import React, { useState } from 'react';
import {
    AsyncStateContext,
    AsyncStateProps,
} from 'ui/elements/AsyncState/types';
import {
    NSAlert,
    NSAsyncState,
    NSButton,
    NSEmptyState,
    NSInline,
    NSSkeleton,
    NSStack,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSAsyncState',
    component: NSAsyncState,
};

const Projects = () => (
    <NSStack gap="8px">
        <NSTypography variant="paragraph-md-p2">Website redesign</NSTypography>
        <NSTypography variant="paragraph-md-p2">Mobile app</NSTypography>
        <NSTypography variant="paragraph-md-p2">Brand guidelines</NSTypography>
    </NSStack>
);

const Template = (args: AsyncStateProps) => (
    <NSAsyncState {...args}>
        <Projects />
    </NSAsyncState>
);

export const Component = Template.bind({});

Component.args = { loading: false, isRefreshing: false, isEmpty: false };

export const Loading = Template.bind({});

Loading.args = { loading: true };

export const LoadingWithSkeleton = Template.bind({});

LoadingWithSkeleton.args = {
    loading: true,
    loadingState: <NSSkeleton.Text lines={3} />,
};

export const LoadingWithCustomIcon = Template.bind({});

LoadingWithCustomIcon.args = { loading: true, loadingIcon: 'refresh' };

export const ErrorWithRetry = Template.bind({});

ErrorWithRetry.args = {
    error: 'Network error',
    errorTitle: 'We could not load the projects',
    onRetry: () => {},
};

export const ErrorWithCustomIconAndText = Template.bind({});

ErrorWithCustomIconAndText.args = {
    error: 'Offline',
    errorIcon: 'thunder',
    errorTitle: 'You are offline',
    errorDescription: 'Your changes are safe. We sync them later.',
    errorActions: <NSButton variant="tertiary">Work offline</NSButton>,
    retryText: 'Connect again',
    retryIcon: null,
    onRetry: () => {},
};

export const ErrorWithCustomComponent = Template.bind({});

ErrorWithCustomComponent.args = {
    error: new Error('The server did not answer in 30 seconds.'),
    onRetry: () => {},
    errorState: ({ error, onRetry }: AsyncStateContext) => (
        <NSAlert
            variant="error"
            icon="auto"
            title="The report did not load"
            description={(error as Error).message}
            actionButtons={[{ children: 'Load again', onClick: onRetry }]}
        />
    ),
};

export const EmptyWithCustomIcon = Template.bind({});

EmptyWithCustomIcon.args = {
    isEmpty: true,
    emptyIcon: 'bell-filled',
    emptyTitle: 'You are up to date',
    emptyDescription: 'New alerts show here.',
    emptyActions: <NSButton variant="secondary">Open settings</NSButton>,
};

export const Empty = Template.bind({});

Empty.args = {
    isEmpty: true,
    emptyState: (
        <NSEmptyState
            title="No projects yet"
            description="Create a project to plan work with your team."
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
        <NSStack gap="24px">
            <NSInline>
                {STEPS.map((name) => (
                    <NSButton
                        key={name}
                        size="small"
                        variant={name === step ? 'primary' : 'tertiary'}
                        onClick={() => setStep(name)}
                    >
                        {name}
                    </NSButton>
                ))}
            </NSInline>
            <NSAsyncState
                loading={step === 'loading'}
                isRefreshing={step === 'refreshing'}
                isEmpty={step === 'empty'}
                error={step === 'error'}
                onRetry={() => setStep('loading')}
            >
                <Projects />
            </NSAsyncState>
        </NSStack>
    );
};
