import React, { useState } from 'react';
import Button, { IconButton } from 'ui/elements/Button';
import Chip from 'ui/elements/Chip';
import Drawer, { DrawerProps } from 'ui/elements/Drawer';
import TextField from 'ui/elements/Form/TextField';
import { IconValue } from 'ui/elements/Icon';
import IconTile from 'ui/elements/IconTile';
import { Inline, Stack } from 'ui/elements/Layout';
import Typography from 'ui/elements/Typography';
import { ComponentColor } from 'ui/foundations';

export default {
    title: 'Elements/Drawer',
    component: Drawer,
    parameters: {
        docs: {
            source: {
                code: `
<div>
    <Button onClick={() => setIsOpen(true)}>Open Drawer</Button>
    <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        fullScreen={false}
        closeOnBackdropClick={true}
        width={'30%'}
        position={'left'}
        shouldDisableScroll={true}
        shouldFocusOnFirstElement={true}
    >
        Drawer Content Here!!!
    </Drawer>
</div>
            `,
            },
        },
    },
};

const Template = (args: DrawerProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setIsOpen(true)}>Open Drawer</Button>
            <Drawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <div
                    style={{
                        padding: '2px 12px',
                        color: 'var(--text-emphasis-primary-default, #16191d)',
                    }}
                >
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
            </Drawer>
        </div>
    );
};

const defaultArgs: DrawerProps = {
    isOpen: false,
    onClose: () => {},
    fullScreen: false,
    closeOnBackdropClick: true,
    width: '30%',
    position: 'left',
    shouldDisableScroll: true,
    shouldFocusOnFirstElement: true,
    className: 'drawer',
};

export const Component = Template.bind({});

Component.args = {
    ...defaultArgs,
};

const TemplateWithHeader = (args: DrawerProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setIsOpen(true)}>Open filters</Button>
            <Drawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <Typography
                    variant="paragraph-md-p2"
                    style={{ padding: '0 16px 16px' }}
                >
                    The title names the dialog for screen readers.
                </Typography>
            </Drawer>
        </>
    );
};

export const WithHeader = TemplateWithHeader.bind({});

WithHeader.args = {
    ...defaultArgs,
    title: 'Filters',
    showCloseButton: true,
    width: '360px',
    position: 'right',
};

const PROJECTS: {
    name: string;
    detail: string;
    icon: IconValue;
    color: ComponentColor;
}[] = [
    { name: 'Website', detail: '12 open tasks', icon: 'globe', color: 'brand' },
    {
        name: 'Mobile app',
        detail: '7 open tasks',
        icon: 'mobile',
        color: 'purple',
    },
    {
        name: 'Billing',
        detail: '3 unpaid invoices',
        icon: 'currency',
        color: 'success',
    },
    {
        name: 'Support',
        detail: '21 new messages',
        icon: 'message',
        color: 'warning',
    },
    {
        name: 'Analytics',
        detail: 'Report on Friday',
        icon: 'growth-up',
        color: 'yellow',
    },
];

const secondaryColor = 'var(--text-emphasis-secondary-default, #5b6271)';

const ProjectList = ({ count = 16 }: { count?: number }) => (
    <Stack gap="4px" style={{ padding: '0 8px 16px' }}>
        <div style={{ padding: 8 }}>
            <TextField
                name="search"
                placeholder="Find a project"
                onChange={() => {}}
            />
        </div>
        <div
            data-testid="member-strip"
            style={{
                display: 'flex',
                gap: 8,
                overflowX: 'auto',
                padding: '0 8px 8px',
            }}
        >
            {['Maya', 'Leo', 'Ines', 'Noah', 'Priya', 'Omar', 'Zoe', 'Kai'].map(
                (name) => (
                    <Chip
                        key={name}
                        size="large"
                        variant="neutral"
                        icon="person"
                        style={{ flex: 'none' }}
                    >
                        {name}
                    </Chip>
                )
            )}
        </div>
        {Array.from({ length: count }, (_, index) => {
            const project = PROJECTS[index % PROJECTS.length];
            return (
                <Inline
                    key={`${project.name}-${String(index)}`}
                    gap="12px"
                    style={{ padding: 8, flexWrap: 'nowrap' }}
                >
                    <IconTile icon={project.icon} color={project.color} />
                    <div>
                        <Typography variant="paragraph-sb-p3" as="div">
                            {project.name}
                        </Typography>
                        <Typography
                            variant="paragraph-md-p4"
                            as="div"
                            color={secondaryColor}
                        >
                            {project.detail}
                        </Typography>
                    </div>
                </Inline>
            );
        })}
    </Stack>
);

const TemplateWithProjects = (args: DrawerProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setIsOpen(true)}>Open projects</Button>
            <Drawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <ProjectList />
            </Drawer>
        </>
    );
};

export const Draggable = TemplateWithProjects.bind({});

Draggable.args = {
    title: 'Projects',
    showCloseButton: true,
    width: '360px',
    position: 'left',
    isDraggable: true,
};

export const Resizable = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [width, setWidth] = useState(360);

    return (
        <Inline gap="12px">
            <Button onClick={() => setIsOpen(true)}>Open projects</Button>
            <Typography variant="paragraph-md-p2" color={secondaryColor}>
                {`Width: ${width}px`}
            </Typography>
            <Drawer
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Projects"
                showCloseButton
                position="right"
                width={`${width}px`}
                isResizable
                isDraggable
                minWidth={280}
                maxWidth={640}
                onWidthChange={setWidth}
            >
                <ProjectList />
            </Drawer>
        </Inline>
    );
};

export const TopAndBottom = () => {
    const [position, setPosition] = useState<'top' | 'bottom' | null>(null);
    const [lastPosition, setLastPosition] = useState<'top' | 'bottom'>('top');

    const open = (next: 'top' | 'bottom') => {
        setPosition(next);
        setLastPosition(next);
    };

    return (
        <Inline gap="12px">
            <Button onClick={() => open('top')}>Open from the top</Button>
            <Button onClick={() => open('bottom')}>Open from the bottom</Button>
            <Drawer
                isOpen={!!position}
                onClose={() => setPosition(null)}
                title="Projects"
                showCloseButton
                position={lastPosition}
                height="320px"
                isDraggable
            >
                <ProjectList />
            </Drawer>
        </Inline>
    );
};

export const CustomGrip = TemplateWithProjects.bind({});

CustomGrip.args = {
    title: 'Projects',
    width: '360px',
    position: 'right',
    isDraggable: true,
    closeThreshold: 0.4,
    dragHandle: (
        <IconTile
            icon="grip-vertical"
            size="small"
            variant="raised"
            shape="circle"
        />
    ),
};
