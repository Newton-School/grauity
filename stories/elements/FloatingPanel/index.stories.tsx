import React, { useRef, useState } from 'react';
import { FloatingPanelProps } from 'ui/elements/FloatingPanel/types';
import {
    NSAvatar,
    NSButton,
    NSFloatingPanel,
    NSIconButton,
    NSIconTile,
    NSInline,
    NSStack,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSFloatingPanel',
    component: NSFloatingPanel,
    parameters: { docs: { story: { inline: false, iframeHeight: 620 } } },
};

const secondary = 'var(--text-emphasis-secondary-default, #5b6271)';

const NOTES = [
    ['Maya Chen', 'The new invoice layout is ready. Please check the totals.'],
    ['Omar Haddad', 'I moved the tax line under the subtotal.'],
    ['Ines Moreau', 'Can we show the due date at the top of the page?'],
    ['Jonas Weber', 'Yes. I also want the project name next to it.'],
    ['Priya Nair', 'The PDF export uses the same layout now.'],
    ['Maya Chen', 'Great. I will send it to the finance team today.'],
];

const Notes = () => (
    <NSStack gap="16px">
        {NOTES.map(([name, text]) => (
            <NSInline
                key={text}
                gap="12px"
                align="start"
                style={{ flexWrap: 'nowrap' }}
            >
                <NSAvatar name={name} size="small" />
                <NSStack gap="2px">
                    <NSTypography variant="paragraph-sb-p3">
                        {name}
                    </NSTypography>
                    <NSTypography variant="paragraph-md-p3" color={secondary}>
                        {text}
                    </NSTypography>
                </NSStack>
            </NSInline>
        ))}
    </NSStack>
);

const Page = ({ children }: { children?: React.ReactNode }) => (
    <NSStack gap="16px" style={{ minHeight: 560 }}>
        <NSTypography variant="heading-sb-h4">Invoice 1042</NSTypography>
        <NSTypography variant="paragraph-md-p2" color={secondary}>
            The page stays usable while the panel is open. Drag the title bar,
            pull an edge, or use the two handles with the keyboard.
        </NSTypography>
        {children}
        <NSInline gap="16px" align="stretch">
            {(['brand', 'purple', 'success'] as const).map((color) => (
                <NSStack
                    key={color}
                    gap="12px"
                    style={{
                        flex: '1 1 160px',
                        padding: 16,
                        borderRadius: 12,
                        background: 'var(--bg-subtle-raised-default)',
                        boxShadow:
                            '0 0 0 1px var(--border-subtle-surface-default), var(--elevation-card)',
                    }}
                >
                    <NSIconTile icon="folder" color={color} variant="solid" />
                    <NSTypography variant="paragraph-sb-p2">
                        Quarterly report
                    </NSTypography>
                    <NSTypography variant="paragraph-md-p3" color={secondary}>
                        12 files, updated this morning
                    </NSTypography>
                </NSStack>
            ))}
        </NSInline>
    </NSStack>
);

const Template = ({ isOpen: isOpenAtStart, ...args }: FloatingPanelProps) => {
    const [isOpen, setIsOpen] = useState(isOpenAtStart);

    return (
        <Page>
            <NSInline>
                <NSButton size="small" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? 'Close comments' : 'Open comments'}
                </NSButton>
            </NSInline>
            <NSFloatingPanel
                {...args}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            >
                <Notes />
            </NSFloatingPanel>
        </Page>
    );
};

const defaultArgs: FloatingPanelProps = {
    isOpen: true,
    title: 'Comments',
    icon: null,
    defaultPosition: 'bottom-right',
    defaultSize: { width: 360, height: 320 },
    minSize: { width: 240, height: 160 },
    isDraggable: true,
    isResizable: true,
    showMinimizeButton: true,
    closeOnEscape: true,
    shouldFocusOnOpen: false,
    boundaryPadding: 12,
    contentPadding: '16px',
    keyboardStep: 16,
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Minimized = Template.bind({});
Minimized.args = { ...defaultArgs, defaultMinimized: true };

export const SnapToCorners = Template.bind({});
SnapToCorners.args = { ...defaultArgs, snapTo: 'corners' };

export const WithoutMomentum = Template.bind({});
WithoutMomentum.args = { ...defaultArgs, shouldUseMomentum: false };

export const SeveralPanels = () => {
    const [open, setOpen] = useState({ files: true, chat: true, people: true });
    const close = (key: keyof typeof open) =>
        setOpen({ ...open, [key]: false });

    return (
        <Page>
            <NSInline>
                <NSButton
                    size="small"
                    onClick={() =>
                        setOpen({ files: true, chat: true, people: true })
                    }
                >
                    Open all panels
                </NSButton>
            </NSInline>
            <NSFloatingPanel
                isOpen={open.files}
                onClose={() => close('files')}
                title="Files"
                icon="folder"
                defaultPosition={{ x: 40, y: 150 }}
                defaultSize={{ width: 300, height: 260 }}
                shouldFocusOnOpen={false}
            >
                <NSTypography variant="paragraph-md-p3" color={secondary}>
                    Select a panel to bring it to the front.
                </NSTypography>
            </NSFloatingPanel>
            <NSFloatingPanel
                isOpen={open.people}
                onClose={() => close('people')}
                title="Members"
                icon="users"
                defaultPosition={{ x: 200, y: 230 }}
                defaultSize={{ width: 300, height: 260 }}
                shouldFocusOnOpen={false}
            >
                <NSTypography variant="paragraph-md-p3" color={secondary}>
                    Four people can open this invoice.
                </NSTypography>
            </NSFloatingPanel>
            <NSFloatingPanel
                isOpen={open.chat}
                onClose={() => close('chat')}
                title="Comments"
                icon="email"
                defaultPosition={{ x: 360, y: 90 }}
                defaultSize={{ width: 340, height: 300 }}
                shouldFocusOnOpen={false}
            >
                <Notes />
            </NSFloatingPanel>
        </Page>
    );
};

export const InsideAnElement = () => {
    const boundaryRef = useRef<HTMLDivElement>(null);

    return (
        <div
            ref={boundaryRef}
            style={{
                position: 'relative',
                height: 440,
                borderRadius: 16,
                background:
                    'radial-gradient(var(--border-subtle-surface-default) 1px, transparent 1px) 0 0 / 20px 20px, var(--bg-subtle-sunken-default)',
                boxShadow:
                    'inset 0 0 0 1px var(--border-subtle-surface-default)',
            }}
        >
            <NSFloatingPanel
                isOpen
                boundary={boundaryRef}
                title="Layers"
                icon="menu-alt2"
                defaultPosition="top-left"
                defaultSize={{ width: 240, height: 300 }}
                showMinimizeButton={false}
                contentPadding="12px"
                shouldFocusOnOpen={false}
            >
                <NSStack gap="8px">
                    {['Header', 'Cover image', 'Totals', 'Footer'].map(
                        (layer) => (
                            <NSTypography key={layer} variant="paragraph-md-p3">
                                {layer}
                            </NSTypography>
                        )
                    )}
                </NSStack>
            </NSFloatingPanel>
        </div>
    );
};

export const Customised = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [position, setPosition] = useState({ x: 420, y: 96 });
    const [size, setSize] = useState({ width: 400, height: 340 });

    return (
        <Page>
            <NSInline>
                <NSButton size="small" onClick={() => setIsOpen(true)}>
                    Open the assistant
                </NSButton>
                <NSTypography variant="paragraph-md-p3" color={secondary}>
                    {`${position.x}, ${position.y} and ${size.width} by ${size.height}`}
                </NSTypography>
            </NSInline>
            <NSFloatingPanel
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                position={position}
                onPositionChange={setPosition}
                size={size}
                onSizeChange={setSize}
                maxSize={{ width: 560 }}
                ariaLabel="Assistant"
                title={
                    <NSInline gap="8px" style={{ flexWrap: 'nowrap' }}>
                        <NSIconTile
                            icon="thunder-filled"
                            color="purple"
                            variant="solid"
                            size="small"
                        />
                        Assistant
                    </NSInline>
                }
                moveIcon="grip-hortizontal"
                minimizeIcon="chevron-down"
                restoreIcon="chevron-up"
                actions={
                    <NSIconButton
                        icon="refresh"
                        ariaLabel="Start again"
                        variant="tertiary"
                        color="neutral"
                        size="small"
                        iconSize="20"
                    />
                }
                labels={{ move: 'Move the assistant', close: 'Hide' }}
                shouldFocusOnOpen={false}
            >
                <Notes />
            </NSFloatingPanel>
        </Page>
    );
};
