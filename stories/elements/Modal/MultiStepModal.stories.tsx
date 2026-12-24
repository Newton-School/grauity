import React, { useState } from 'react';
import Button from 'ui/elements/Button';
import MultiStepModal, {
    MultiStepModalProps,
} from 'ui/elements/Modal/MultiStepModal';
import Typography from 'ui/elements/Typography';

import withEnableBodyScroll from '../../decorators/withEnableBodyScroll';
import withInlineContainer from '../../decorators/withInlineContainer';
import multiStepArgs from './multiStepArgs';

export default {
    title: 'Elements/MultiStepModal',
    component: MultiStepModal,
    decorators: [withEnableBodyScroll, withInlineContainer],
};

const Template = (args: MultiStepModalProps) => <MultiStepModal {...args} />;

export const Component = Template.bind({});

Component.args = {
    ...multiStepArgs,
};

const tourSteps: MultiStepModalProps['modalSteps'] = [
    {
        title: 'Welcome to your course page',
        description: 'Three short steps show you where things are.',
        nextButtonText: 'Show me',
    },
    {
        target: '#tour-timetable',
        title: 'Your timetable',
        description: 'Lectures and assignments of this week, in one place.',
    },
    {
        target: '#tour-doubt',
        placement: 'left',
        title: 'Ask a doubt',
        description: 'Send a question at any time. A mentor answers it here.',
    },
    {
        target: '#tour-profile',
        placement: 'bottom-end',
        title: 'Your profile',
        description: 'Change your photo, your language and your alerts.',
    },
];

const cardStyle: React.CSSProperties = {
    padding: 20,
    border: '1px solid var(--border-subtle-primary-default, #e1e5ea)',
    borderRadius: 12,
    background: 'var(--bg-subtle-primary-default, #ffffff)',
};

const tourParameters = {
    docs: { story: { inline: false, height: '480px' } },
};

const TourTemplate = (args: Partial<MultiStepModalProps>) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div style={{ display: 'grid', gap: 24, maxWidth: 760 }}>
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Button variant="secondary" onClick={() => setIsOpen(true)}>
                    Take the tour
                </Button>
                <Button id="tour-profile" variant="tertiary" icon="person">
                    Profile
                </Button>
            </div>
            <div id="tour-timetable" style={cardStyle}>
                <Typography variant="heading-sb-h5">This week</Typography>
                <Typography variant="paragraph-md-p2">
                    Graphs, Monday at 18:00
                </Typography>
            </div>
            <div
                style={{
                    ...cardStyle,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 640,
                }}
            >
                <Typography variant="paragraph-md-p2">
                    You have a question?
                </Typography>
                <Button id="tour-doubt">Ask a doubt</Button>
            </div>
            <MultiStepModal
                modalSteps={tourSteps}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                {...args}
            />
        </div>
    );
};

export const Tour = (args: Partial<MultiStepModalProps>) => (
    <TourTemplate {...args} />
);

Tour.parameters = tourParameters;

export const TourWithBanner = () => (
    <TourTemplate
        showCloseButton
        showSkipButton={false}
        modalSteps={[
            {
                target: '#tour-timetable',
                banner: (
                    <div
                        style={{
                            height: 120,
                            background:
                                'var(--bg-subtle-brand-default, #e5f1ff)',
                        }}
                    />
                ),
                title: 'Your timetable has a new look',
                description: 'You can now see the whole week.',
                nextButtonText: 'Got it',
            },
        ]}
    />
);

TourWithBanner.parameters = tourParameters;
