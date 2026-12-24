import React, { useState } from 'react';
import { IconTileProps } from 'ui/elements/IconTile/types';
import { SortableListProps } from 'ui/elements/SortableList/types';
import {
    NSAvatar,
    NSButton,
    NSIconTile,
    NSInline,
    NSSortableList,
    NSStack,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSSortableList',
    component: NSSortableList,
};

interface Task {
    id: string;
    title: string;
    detail: string;
    owner: string;
    icon: IconTileProps['icon'];
    color: IconTileProps['color'];
}

const TASKS: Task[] = [
    {
        id: 'brief',
        title: 'Write the project brief',
        detail: 'Goals, scope and the people who decide',
        owner: 'Maya Chen',
        icon: 'book',
        color: 'brand',
    },
    {
        id: 'design',
        title: 'Design the first screens',
        detail: 'Dashboard, settings and the empty states',
        owner: 'Omar Haddad',
        icon: 'pen',
        color: 'purple',
    },
    {
        id: 'api',
        title: 'Agree on the API',
        detail: 'Endpoints, errors and rate limits',
        owner: 'Ines Moreau',
        icon: 'code',
        color: 'success',
    },
    {
        id: 'beta',
        title: 'Invite the beta group',
        detail: '25 customers who asked for early access',
        owner: 'Jonas Weber',
        icon: 'email',
        color: 'yellow',
    },
    {
        id: 'launch',
        title: 'Plan the launch',
        detail: 'Date, release notes and support hours',
        owner: 'Priya Nair',
        icon: 'flag',
        color: 'error',
    },
];

const secondary = 'var(--text-emphasis-secondary-default, #5b6271)';

const renderTask = (task: Task) => (
    <NSInline gap="12px" style={{ flexWrap: 'nowrap' }}>
        <NSIconTile icon={task.icon} color={task.color} />
        <NSStack gap="2px" style={{ flex: 1, minWidth: 0 }}>
            <NSTypography variant="paragraph-sb-p2">{task.title}</NSTypography>
            <NSTypography variant="paragraph-md-p3" color={secondary} lines={1}>
                {task.detail}
            </NSTypography>
        </NSStack>
        <NSAvatar name={task.owner} size="small" />
    </NSInline>
);

const Template = (args: SortableListProps<Task>) => (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <NSSortableList {...args} />
    </div>
);

const defaultArgs: SortableListProps<Task> = {
    defaultItems: TASKS,
    getItemId: (task) => task.id,
    getItemLabel: (task) => task.title,
    renderItem: renderTask,
    orientation: 'vertical',
    variant: 'raised',
    size: 'medium',
    gap: '8px',
    showDragHandle: true,
    dragHandleIcon: 'grip-vertical',
    showMoveButtons: true,
    isDisabled: false,
    ariaLabel: 'Tasks',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Divided = Template.bind({});
Divided.args = {
    ...defaultArgs,
    variant: 'divided',
    gap: '0px',
    size: 'small',
    defaultItems: ['Name', 'Status', 'Owner', 'Due date', 'Budget'],
    getItemId: (name: string) => name,
    getItemLabel: undefined,
    renderItem: (name: string) => (
        <NSTypography variant="paragraph-md-p2">{name}</NSTypography>
    ),
    ariaLabel: 'Table columns',
};

export const WholeItem = Template.bind({});
WholeItem.args = {
    ...defaultArgs,
    showDragHandle: false,
    showMoveButtons: false,
};

export const Horizontal = () => (
    <div style={{ overflowX: 'auto', padding: 16, margin: -16 }}>
        <NSSortableList
            orientation="horizontal"
            size="small"
            defaultItems={[
                'Backlog',
                'Ready',
                'In progress',
                'In review',
                'Released',
            ]}
            getItemId={(name) => name}
            renderItem={(name, { index }) => (
                <NSInline gap="8px" style={{ flexWrap: 'nowrap' }}>
                    <NSTypography variant="paragraph-sb-p3">
                        {name}
                    </NSTypography>
                    <NSTypography variant="paragraph-md-p3" color={secondary}>
                        {index + 1}
                    </NSTypography>
                </NSInline>
            )}
            ariaLabel="Board stages"
        />
    </div>
);

const INVOICES = Array.from({ length: 24 }, (_, index) => ({
    number: 1042 + index,
    amount: `$${(index * 137) % 900}.00`,
}));

export const InsideAScrollArea = () => (
    <div
        style={{
            maxWidth: 480,
            height: 360,
            margin: '0 auto',
            padding: 16,
            overflowY: 'auto',
        }}
    >
        <NSSortableList
            size="small"
            gap="6px"
            defaultItems={INVOICES}
            getItemId={(invoice) => invoice.number}
            getItemLabel={(invoice) => `Invoice ${invoice.number}`}
            renderItem={(invoice) => (
                <NSInline justify="between" gap="12px">
                    <NSTypography variant="paragraph-md-p2">
                        {`Invoice ${invoice.number}`}
                    </NSTypography>
                    <NSTypography variant="paragraph-md-p2" color={secondary}>
                        {invoice.amount}
                    </NSTypography>
                </NSInline>
            )}
            ariaLabel="Invoices"
        />
    </div>
);

export const ControlledWithLockedItem = () => {
    const [tasks, setTasks] = useState(TASKS);

    return (
        <NSStack gap="16px" style={{ maxWidth: 560, margin: '0 auto' }}>
            <NSSortableList
                items={tasks}
                getItemId={(task) => task.id}
                getItemLabel={(task) => task.title}
                renderItem={renderTask}
                isItemDisabled={(task) => task.id === 'launch'}
                onReorder={setTasks}
                ariaLabel="Tasks"
            />
            <NSInline>
                <NSButton
                    size="small"
                    variant="secondary"
                    color="neutral"
                    onClick={() =>
                        setTasks(
                            [...tasks].sort((a, b) =>
                                a.title.localeCompare(b.title)
                            )
                        )
                    }
                >
                    Sort by name
                </NSButton>
                <NSButton
                    size="small"
                    variant="tertiary"
                    color="neutral"
                    onClick={() => setTasks(TASKS)}
                >
                    Reset
                </NSButton>
            </NSInline>
        </NSStack>
    );
};

const COVERS: { name: string; color: string }[] = [
    { name: 'Harbour', color: 'brand' },
    { name: 'Orchard', color: 'success' },
    { name: 'Lantern', color: 'yellow' },
    { name: 'Violet', color: 'purple' },
];

export const Customised = () => (
    <div style={{ margin: -16, padding: 16, overflowX: 'auto' }}>
        <NSSortableList
            orientation="horizontal"
            variant="plain"
            gap="16px"
            showDragHandle={false}
            showMoveButtons={false}
            defaultItems={COVERS}
            getItemId={(cover) => cover.name}
            getItemLabel={(cover) => cover.name}
            renderItem={(cover, { isFirst, isDragging, move }) => (
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        boxSizing: 'border-box',
                        width: 168,
                        height: 208,
                        padding: 16,
                        borderRadius: 12,
                        background: `linear-gradient(rgba(255, 255, 255, 0.18), transparent), var(--bg-emphasis-${cover.color}-default)`,
                        boxShadow: isDragging
                            ? 'var(--elevation-floating)'
                            : 'var(--elevation-card)',
                        color: 'var(--text-emphasis-white-default, #ffffff)',
                        transition: 'box-shadow 150ms ease-out',
                    }}
                >
                    <NSTypography variant="heading-sb-h6" color="currentColor">
                        {cover.name}
                    </NSTypography>
                    {isFirst ? (
                        <NSTypography
                            variant="paragraph-sb-p3"
                            color="currentColor"
                        >
                            Cover image
                        </NSTypography>
                    ) : (
                        <NSButton
                            size="small"
                            variant="secondary"
                            color="neutral"
                            onClick={() => move(0)}
                        >
                            Set as cover
                        </NSButton>
                    )}
                </div>
            )}
            labels={{
                itemRole: 'draggable cover',
                dropped: ({ label, position }) =>
                    `${label} is now ${position}.`,
            }}
            ariaLabel="Album covers"
        />
    </div>
);

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, isDisabled: true };
