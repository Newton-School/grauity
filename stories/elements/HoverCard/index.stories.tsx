import React from 'react';
import { HoverCardProps } from 'ui/elements/HoverCard/types';
import {
    NSAvatar,
    NSButton,
    NSChip,
    NSHoverCard,
    NSInline,
    NSStack,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSHoverCard',
    component: NSHoverCard,
};

const SECONDARY = 'var(--text-emphasis-secondary-default, #5b6271)';

const Person = ({ name, job }: { name: string; job: string }) => (
    <NSStack gap="12px">
        <NSInline gap="12px">
            <NSAvatar name={name} size="large" />
            <NSStack gap="0px">
                <NSTypography as="div" variant="paragraph-sb-p3">
                    {name}
                </NSTypography>
                <NSTypography
                    as="div"
                    variant="paragraph-md-p4"
                    color={SECONDARY}
                >
                    {job}
                </NSTypography>
            </NSStack>
        </NSInline>
        <NSTypography as="div" variant="paragraph-md-p3">
            Works on search and navigation. Usually answers in one hour.
        </NSTypography>
        <NSInline gap="8px">
            <NSChip size="small" variant="brand">
                Design
            </NSChip>
            <NSChip size="small" variant="neutral">
                Research
            </NSChip>
        </NSInline>
    </NSStack>
);

const Template = (args: HoverCardProps) => (
    <div style={{ padding: '200px 24px 24px' }}>
        <NSHoverCard {...args}>
            <NSButton variant="secondary">Maya Lopez</NSButton>
        </NSHoverCard>
    </div>
);

export const Component = Template.bind({});
Component.args = {
    content: <Person name="Maya Lopez" job="Product designer" />,
    placement: 'top',
    openDelay: 300,
    closeDelay: 160,
    maxWidth: '320px',
    isDisabled: false,
};

export const DefaultOpen = Template.bind({});
DefaultOpen.args = { ...Component.args, defaultOpen: true };

export const NextToEachOther = () => (
    <div style={{ padding: '200px 24px 24px' }}>
        <NSInline gap="8px">
            {[
                ['Maya Lopez', 'Product designer'],
                ['Omar Haddad', 'Engineer'],
                ['Lena Fischer', 'Researcher'],
            ].map(([name, job]) => (
                <NSHoverCard
                    key={name}
                    content={<Person name={name} job={job} />}
                >
                    <NSButton variant="tertiary" color="neutral">
                        {name}
                    </NSButton>
                </NSHoverCard>
            ))}
        </NSInline>
    </div>
);
