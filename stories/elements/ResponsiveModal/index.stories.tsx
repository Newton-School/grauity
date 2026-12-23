import React, { useState } from 'react';
import Button from 'ui/elements/Button';
import TextField from 'ui/elements/Form/TextField';
import ResponsiveModal, {
    ResponsiveModalProps,
} from 'ui/elements/ResponsiveModal';

export default {
    title: 'Elements/ResponsiveModal',
    component: ResponsiveModal,
};

const Template = (args: ResponsiveModalProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setIsOpen(true)}>Edit profile</Button>
            <ResponsiveModal
                {...args}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                action={
                    <Button fullWidth onClick={() => setIsOpen(false)}>
                        Save
                    </Button>
                }
            >
                <TextField name="name" label="Name" placeholder="Your name" />
            </ResponsiveModal>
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
