import React, { useState } from 'react';
import { ResponsiveModalProps } from 'ui/elements/ResponsiveModal';
import { NSButton, NSResponsiveModal, NSTextField } from 'ui/index';

export default {
    title: 'Elements/NSResponsiveModal',
    component: NSResponsiveModal,
};

const Template = (args: ResponsiveModalProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <NSButton onClick={() => setIsOpen(true)}>Edit profile</NSButton>
            <NSResponsiveModal
                {...args}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                action={
                    <NSButton fullWidth onClick={() => setIsOpen(false)}>
                        Save
                    </NSButton>
                }
            >
                <NSTextField name="name" label="Name" placeholder="Your name" />
            </NSResponsiveModal>
        </>
    );
};

export const Default = Template.bind({});
Default.args = {
    title: 'Edit profile',
    description: 'Learners see this name in the class list.',
    showCloseButton: true,
};

export const SheetOnTablet = Template.bind({});
SheetOnTablet.args = {
    ...Default.args,
    breakpoint: 'tablet',
};
