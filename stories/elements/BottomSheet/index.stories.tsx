import React, { useState } from 'react';
import BottomSheet, { BottomSheetProps } from 'ui/elements/BottomSheet';
import Button, { IconButton } from 'ui/elements/Button';
import TextField from 'ui/elements/Form/TextField';
import { IconValue } from 'ui/elements/Icon';
import IconTile from 'ui/elements/IconTile';
import { Inline, Stack } from 'ui/elements/Layout';
import Typography from 'ui/elements/Typography';
import { ComponentColor, SURFACES } from 'ui/foundations';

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
            <BottomSheet
                {...args}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            >
                <Typography
                    variant="paragraph-md-p2"
                    style={{ padding: '0 16px 16px' }}
                >
                    The title names the dialog for screen readers.
                </Typography>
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

const FILES: {
    name: string;
    detail: string;
    icon: IconValue;
    color: ComponentColor;
}[] = [
    {
        name: 'Brand guidelines.pdf',
        detail: '4.2 MB',
        icon: 'file-alt',
        color: 'error',
    },
    {
        name: 'Launch plan',
        detail: 'Edited today',
        icon: 'project',
        color: 'brand',
    },
    {
        name: 'Invoice 1042',
        detail: 'Paid on 3 March',
        icon: 'currency',
        color: 'success',
    },
    {
        name: 'Homepage hero.png',
        detail: '1.8 MB',
        icon: 'image',
        color: 'purple',
    },
    {
        name: 'Release notes',
        detail: 'Draft',
        icon: 'note',
        color: 'yellow',
    },
    {
        name: 'Usage export.csv',
        detail: '312 KB',
        icon: 'database',
        color: 'neutral',
    },
    {
        name: 'Demo recording',
        detail: '12 minutes',
        icon: 'video',
        color: 'warning',
    },
    {
        name: 'Backlog',
        detail: '48 tasks',
        icon: 'list-checked',
        color: 'brand',
    },
];

const secondaryColor = 'var(--text-emphasis-secondary-default, #5b6271)';

const FileList = ({ count = 24 }: { count?: number }) => (
    <Stack gap="4px" style={{ padding: '0 8px 16px' }}>
        {Array.from({ length: count }, (_, index) => {
            const file = FILES[index % FILES.length];
            return (
                <Inline
                    key={`${file.name}-${String(index)}`}
                    gap="12px"
                    style={{ padding: 8, flexWrap: 'nowrap' }}
                >
                    <IconTile icon={file.icon} color={file.color} />
                    <div>
                        <Typography variant="paragraph-sb-p3" as="div">
                            {file.name}
                        </Typography>
                        <Typography
                            variant="paragraph-md-p4"
                            as="div"
                            color={secondaryColor}
                        >
                            {file.detail}
                        </Typography>
                    </div>
                </Inline>
            );
        })}
    </Stack>
);

const FolderStrip = () => (
    <div
        data-testid="folder-strip"
        style={{
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            padding: '4px 16px 16px',
        }}
    >
        {[
            'Design',
            'Finance',
            'Marketing',
            'Research',
            'Contracts',
            'Archive',
            'Shared',
            'Templates',
        ].map((name) => (
            <Stack
                key={name}
                gap="8px"
                style={{
                    flex: '0 0 112px',
                    padding: 12,
                    borderRadius: 12,
                    background: SURFACES.sunken,
                    boxShadow: `inset 0 0 0 1px ${SURFACES.line}`,
                }}
            >
                <IconTile icon="folder" color="brand" size="small" />
                <Typography variant="paragraph-sb-p3" as="div">
                    {name}
                </Typography>
            </Stack>
        ))}
    </div>
);

const SnapTemplate = (args: BottomSheetProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setIsOpen(true)}>Open files</Button>
            <BottomSheet
                {...args}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            >
                <FolderStrip />
                <FileList />
            </BottomSheet>
        </>
    );
};

export const SnapPoints = SnapTemplate.bind({});

SnapPoints.args = {
    title: 'Files',
    showCloseButton: true,
    snapPoints: [0.45, 0.9],
};

export const ThreeSnapPoints = SnapTemplate.bind({});

ThreeSnapPoints.args = {
    title: 'Files',
    snapPoints: [184, 0.55, 0.94],
    dragHandleLabel: 'Change the height of the file list',
};

export const ControlledSnapPoint = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [snapPoint, setSnapPoint] = useState(0.4);

    return (
        <>
            <Button onClick={() => setIsOpen(true)}>Add a task</Button>
            <BottomSheet
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="New task"
                snapPoints={[0.4, 0.85]}
                activeSnapPoint={snapPoint}
                onSnapPointChange={setSnapPoint}
            >
                <Stack gap="16px" style={{ padding: '0 16px 16px' }}>
                    <TextField
                        name="task"
                        label="Name"
                        placeholder="Send the invoice"
                        onChange={() => {}}
                    />
                    <Inline gap="8px">
                        <Button
                            variant="secondary"
                            color="neutral"
                            onClick={() =>
                                setSnapPoint(snapPoint === 0.4 ? 0.85 : 0.4)
                            }
                        >
                            {snapPoint === 0.4 ? 'More fields' : 'Fewer fields'}
                        </Button>
                        <Button onClick={() => setIsOpen(false)}>Save</Button>
                    </Inline>
                    <TextField
                        name="owner"
                        label="Team member"
                        placeholder="Maya Patel"
                        onChange={() => {}}
                    />
                    <TextField
                        name="project"
                        label="Project"
                        placeholder="Website"
                        onChange={() => {}}
                    />
                </Stack>
            </BottomSheet>
        </>
    );
};

export const NonModal = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [count, setCount] = useState(0);

    return (
        <Stack gap="16px" style={{ minHeight: 640 }}>
            <Inline gap="8px">
                <Button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? 'Hide files' : 'Show files'}
                </Button>
                <Button
                    variant="secondary"
                    color="neutral"
                    onClick={() => setCount(count + 1)}
                >
                    {`The page still works: ${count}`}
                </Button>
            </Inline>
            <BottomSheet
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Files"
                isModal={false}
                closeOnPullDown={false}
                snapPoints={[168, 0.5, 0.9]}
            >
                <FileList />
            </BottomSheet>
        </Stack>
    );
};

export const CustomHandle = SnapTemplate.bind({});

CustomHandle.args = {
    ariaLabel: 'Files',
    snapPoints: [0.5, 0.92],
    closeThreshold: 0.5,
    dragHandleLabel: 'Show more or fewer files',
    dragHandle: (
        <IconTile icon="grip-hortizontal" size="small" shape="circle" />
    ),
};
