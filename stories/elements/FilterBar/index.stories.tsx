import React, { useState } from 'react';
import { BaseItemOptionProps } from 'ui/elements/DropdownMenu/types';
import {
    NSButton,
    NSDropdown,
    NSDropdownMenuBaseItemType,
    NSFilterBar,
    NSSearchField,
    NSSegmentedControl,
} from 'ui/index';

export default {
    title: 'Elements/NSFilterBar',
    component: NSFilterBar,
};

const PROJECTS: BaseItemOptionProps[] = [
    { value: 'website', label: 'Website' },
    { value: 'app', label: 'Mobile app' },
    { value: 'brand', label: 'Brand' },
].map((item) => ({ ...item, type: NSDropdownMenuBaseItemType.OPTION }));

const STATUS_LABELS: Record<string, string> = {
    active: 'Active',
    paused: 'Paused',
};

export const Component = () => {
    const [project, setProject] = useState<BaseItemOptionProps | null>(
        PROJECTS[0]
    );
    const [status, setStatus] = useState('active');

    const activeFilters = [
        project && {
            id: 'project',
            label: 'Project',
            value: project.label,
            icon: 'folder' as const,
        },
        status !== 'all' && {
            id: 'status',
            label: 'Status',
            value: STATUS_LABELS[status],
        },
    ].filter(Boolean);

    const clearFilter = (id: string) =>
        id === 'project' ? setProject(null) : setStatus('all');

    return (
        <NSFilterBar
            search={
                <NSSearchField
                    placeholder="Search tasks"
                    ariaLabel="Search tasks"
                />
            }
            activeFilters={activeFilters}
            onRemoveFilter={clearFilter}
            onClearAll={() => {
                setProject(null);
                setStatus('all');
            }}
            actions={<NSButton icon="plus">New task</NSButton>}
        >
            <div style={{ width: 160 }}>
                <NSDropdown
                    name="project"
                    placeholder="Project"
                    items={PROJECTS}
                    value={project}
                    onChange={(value) =>
                        setProject(value as BaseItemOptionProps)
                    }
                />
            </div>
            <NSSegmentedControl
                ariaLabel="Status"
                value={status}
                onChange={setStatus}
                options={[
                    { value: 'all', label: 'All' },
                    { value: 'active', label: 'Active' },
                    { value: 'paused', label: 'Paused' },
                ]}
            />
        </NSFilterBar>
    );
};

export const NoActiveFilters = () => (
    <NSFilterBar search={<NSSearchField ariaLabel="Search orders" />}>
        <NSSegmentedControl
            ariaLabel="Period"
            options={[
                { value: 'week', label: 'This week' },
                { value: 'month', label: 'This month' },
            ]}
        />
    </NSFilterBar>
);
