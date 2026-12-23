import React, { useState } from 'react';
import BottomSheet, { BottomSheetProps } from 'ui/elements/BottomSheet';
import Button, { IconButton } from 'ui/elements/Button';

export default {
    title: 'Elements/BottomSheet',
    component: BottomSheet,
    parameters: {
        docs: {
            source: {
                code: `
<div>
    <Button onClick={() => setIsOpen(true)}>Open BottomSheet</Button>
    <BottomSheet
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        fullScreen={false}
        closeOnBackdropClick={true}
        height={'50%'}
        showDragHandle={true}
        closeOnPullDown={true}
        shouldDisableScroll{true}
        shouldFocusOnFirstElement{true}
    >
        Bottom Sheet Content Here!!!
    </BottomSheet>
</div>
            `,
            },
        },
    },
};

const Template = (args: BottomSheetProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setIsOpen(true)}>Open BottomSheet</Button>
            <BottomSheet
                {...args}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            >
                <div style={{ padding: '2px 12px' }}>
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <span>These are my tasks for next week:</span>
                        <IconButton
                            icon="close"
                            variant="secondary"
                            color="neutral"
                            size="small"
                            onClick={() => setIsOpen(false)}
                        />
                    </div>
                    <ul>
                        {Array.from({ length: 30 }).map((_, index) => (
                            // eslint-disable-next-line react/no-array-index-key
                            <li key={index}>Task {index + 1}</li>
                        ))}
                    </ul>
                </div>
            </BottomSheet>
        </div>
    );
};

const defaultArgs: BottomSheetProps = {
    isOpen: false,
    onClose: () => {},
    fullScreen: false,
    closeOnBackdropClick: true,
    height: '50%',
    showDragHandle: true,
    closeOnPullDown: true,
    shouldDisableScroll: true,
    shouldFocusOnFirstElement: true,
    className: 'bottom-sheet',
};

export const Component = Template.bind({});

Component.args = {
    ...defaultArgs,
};

const TemplateWithHeader = (args: BottomSheetProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setIsOpen(true)}>Open filters</Button>
            <BottomSheet {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <p style={{ padding: '0 16px 16px', margin: 0 }}>
                    The title names the dialog for screen readers.
                </p>
            </BottomSheet>
        </>
    );
};

export const WithHeader = TemplateWithHeader.bind({});

WithHeader.args = {
    ...defaultArgs,
    title: 'Filters',
    showCloseButton: true,
    height: 'auto',
};
