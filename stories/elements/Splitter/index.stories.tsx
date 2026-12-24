import React, { useState } from 'react';
import { IconSlot, IconValue } from 'ui/elements/Icon';
import { SplitterProps } from 'ui/elements/Splitter/types';
import {
    NSAvatar,
    NSIconButton,
    NSInline,
    NSSplitter,
    NSStack,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSSplitter',
    component: NSSplitter,
};

const secondary = 'var(--text-emphasis-secondary-default, #5b6271)';

const FILES: { name: string; icon: IconValue }[] = [
    { name: 'Brand guide', icon: 'book' },
    { name: 'Invoices', icon: 'folder' },
    { name: 'Launch plan', icon: 'flag' },
    { name: 'Meeting notes', icon: 'email' },
    { name: 'Roadmap', icon: 'map-pin' },
];

const Files = ({ isCompact = false }: { isCompact?: boolean }) => (
    <NSStack gap="2px" style={{ padding: 8 }}>
        {FILES.map(({ name, icon }, index) => (
            <NSInline
                key={name}
                gap="8px"
                justify={isCompact ? 'center' : 'start'}
                title={name}
                style={{
                    flexWrap: 'nowrap',
                    padding: 8,
                    borderRadius: 8,
                    background:
                        index === 2
                            ? 'var(--bg-subtle-track-default)'
                            : 'transparent',
                    color: index === 2 ? 'inherit' : secondary,
                }}
            >
                <IconSlot icon={icon} size="20" color="currentColor" />
                {!isCompact && (
                    <NSTypography
                        variant="paragraph-md-p3"
                        color="currentColor"
                        lines={1}
                    >
                        {name}
                    </NSTypography>
                )}
            </NSInline>
        ))}
    </NSStack>
);

const Preview = () => (
    <NSStack gap="12px" style={{ padding: 24 }}>
        <NSTypography variant="heading-sb-h5">Launch plan</NSTypography>
        <NSTypography variant="paragraph-md-p2" color={secondary}>
            We open the beta on the first Monday of the month. The release notes
            go out on the same day, and the support team answers questions for
            two weeks.
        </NSTypography>
        <NSTypography variant="paragraph-md-p2" color={secondary}>
            Drag the divider, or select it and use the arrow keys.
        </NSTypography>
    </NSStack>
);

const PEOPLE = ['Maya Chen', 'Omar Haddad', 'Ines Moreau', 'Jonas Weber'];

const People = () => (
    <NSStack gap="12px" style={{ padding: 16 }}>
        <NSTypography variant="paragraph-sb-p3">Members</NSTypography>
        {PEOPLE.map((name) => (
            <NSInline key={name} gap="8px" style={{ flexWrap: 'nowrap' }}>
                <NSAvatar name={name} size="small" />
                <NSTypography
                    variant="paragraph-md-p3"
                    color={secondary}
                    lines={1}
                >
                    {name}
                </NSTypography>
            </NSInline>
        ))}
    </NSStack>
);

const Template = (args: SplitterProps) => (
    <div style={{ height: 360 }}>
        <NSSplitter {...args}>
            <NSSplitter.Panel defaultSize={26} minSize={16}>
                <Files />
            </NSSplitter.Panel>
            <NSSplitter.Panel minSize={30}>
                <Preview />
            </NSSplitter.Panel>
            <NSSplitter.Panel defaultSize={24} minSize={16}>
                <People />
            </NSSplitter.Panel>
        </NSSplitter>
    </div>
);

const defaultArgs: SplitterProps = {
    orientation: 'horizontal',
    variant: 'framed',
    showHandleGrip: true,
    showStepButtons: true,
    keyboardStep: 5,
    hitAreaSize: 24,
    isDisabled: false,
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Separated = Template.bind({});
Separated.args = { ...defaultArgs, variant: 'separated' };

export const Vertical = () => (
    <div style={{ height: 420 }}>
        <NSSplitter orientation="vertical" variant="framed">
            <NSSplitter.Panel defaultSize={60} minSize={20}>
                <Preview />
            </NSSplitter.Panel>
            <NSSplitter.Panel minSize={20}>
                <People />
            </NSSplitter.Panel>
        </NSSplitter>
    </div>
);

export const Nested = () => (
    <div style={{ height: 480 }}>
        <NSSplitter variant="separated">
            <NSSplitter.Panel defaultSize={28} minSize={18}>
                <Files />
            </NSSplitter.Panel>
            <NSSplitter.Panel minSize={30} showSurface={false}>
                <NSSplitter orientation="vertical" variant="separated">
                    <NSSplitter.Panel defaultSize={62} minSize={25}>
                        <Preview />
                    </NSSplitter.Panel>
                    <NSSplitter.Panel minSize={20}>
                        <People />
                    </NSSplitter.Panel>
                </NSSplitter>
            </NSSplitter.Panel>
        </NSSplitter>
    </div>
);

export const Collapsible = () => (
    <div style={{ height: 360 }}>
        <NSSplitter
            variant="framed"
            handleGripIcon="grip-vertical"
            labels={{ handle: () => 'Resize the file list' }}
        >
            <NSSplitter.Panel
                defaultSize={30}
                minSize={22}
                maxSize={50}
                isCollapsible
                collapsedSize={7}
                style={{ background: 'var(--bg-subtle-sunken-default)' }}
            >
                {({ isCollapsed }) => <Files isCompact={isCollapsed} />}
            </NSSplitter.Panel>
            <NSSplitter.Panel>
                <Preview />
            </NSSplitter.Panel>
        </NSSplitter>
    </div>
);

export const Controlled = () => {
    const [sizes, setSizes] = useState([50, 50]);

    return (
        <NSStack gap="12px">
            <NSInline justify="between">
                <NSTypography variant="paragraph-md-p3" color={secondary}>
                    {`${Math.round(sizes[0])}% and ${Math.round(sizes[1])}%`}
                </NSTypography>
                <NSInline gap="4px">
                    <NSIconButton
                        icon="sidebar-left"
                        ariaLabel="Make the left side wide"
                        variant="tertiary"
                        color="neutral"
                        size="small"
                        iconSize="20"
                        onClick={() => setSizes([75, 25])}
                    />
                    <NSIconButton
                        icon="sidebar-right"
                        ariaLabel="Make the right side wide"
                        variant="tertiary"
                        color="neutral"
                        size="small"
                        iconSize="20"
                        onClick={() => setSizes([25, 75])}
                    />
                </NSInline>
            </NSInline>
            <div style={{ height: 300 }}>
                <NSSplitter
                    variant="framed"
                    sizes={sizes}
                    onSizesChange={setSizes}
                >
                    <NSSplitter.Panel>
                        <Preview />
                    </NSSplitter.Panel>
                    <NSSplitter.Panel>
                        <People />
                    </NSSplitter.Panel>
                </NSSplitter>
            </div>
        </NSStack>
    );
};

export const CustomHandle = () => (
    <div style={{ height: 360 }}>
        <NSSplitter
            variant="framed"
            showStepButtons={false}
            renderHandle={({ isCollapsed, toggleCollapse }) => (
                <button
                    type="button"
                    aria-label={isCollapsed ? 'Show the list' : 'Hide the list'}
                    onClick={toggleCollapse}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 28,
                        height: 28,
                        padding: 0,
                        border: 0,
                        borderRadius: '50%',
                        background: 'var(--bg-subtle-control-default)',
                        boxShadow:
                            '0 0 0 1px var(--border-subtle-surface-default), var(--elevation-lift)',
                        color: 'inherit',
                        cursor: 'pointer',
                    }}
                >
                    <IconSlot
                        icon={isCollapsed ? 'chevron-right' : 'chevron-left'}
                        size="16"
                        color="currentColor"
                    />
                </button>
            )}
        >
            <NSSplitter.Panel defaultSize={30} minSize={20} isCollapsible>
                <Files />
            </NSSplitter.Panel>
            <NSSplitter.Panel>
                <Preview />
            </NSSplitter.Panel>
        </NSSplitter>
    </div>
);

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, isDisabled: true };
