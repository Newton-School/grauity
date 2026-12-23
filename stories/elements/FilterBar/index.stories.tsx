import React, { useState } from 'react';
import {
    BaseItemOptionProps,
    BaseItemType,
} from 'ui/elements/DropdownMenu/types';
import FilterBar from 'ui/elements/FilterBar';
import Dropdown from 'ui/elements/Form/Dropdown';
import SearchField from 'ui/elements/SearchField';
import SegmentedControl from 'ui/elements/SegmentedControl';

export default {
    title: 'Elements/FilterBar',
    component: FilterBar,
};

const COURSES: BaseItemOptionProps[] = [
    { value: 'web', label: 'Web Development' },
    { value: 'dsa', label: 'Data Structures' },
    { value: 'data', label: 'Data Science' },
].map((item) => ({ ...item, type: BaseItemType.OPTION }));

export const Component = () => {
    const [course, setCourse] = useState<BaseItemOptionProps | null>(
        COURSES[0]
    );
    const [status, setStatus] = useState('active');

    const activeFilters = [
        course && {
            id: 'course',
            label: `Course: ${course.label}`,
        },
        status !== 'all' && { id: 'status', label: `Status: ${status}` },
    ].filter(Boolean);

    const clearFilter = (id: string) =>
        id === 'course' ? setCourse(null) : setStatus('all');

    return (
        <FilterBar
            search={
                <SearchField
                    placeholder="Search students"
                    ariaLabel="Search students"
                />
            }
            activeFilters={activeFilters}
            onRemoveFilter={clearFilter}
            onClearAll={() => {
                setCourse(null);
                setStatus('all');
            }}
        >
            <div style={{ minWidth: 220 }}>
                <Dropdown
                    name="course"
                    placeholder="Course"
                    items={COURSES}
                    value={course}
                    onChange={(value) =>
                        setCourse(value as BaseItemOptionProps)
                    }
                />
            </div>
            <SegmentedControl
                ariaLabel="Status"
                value={status}
                onChange={setStatus}
                options={[
                    { value: 'all', label: 'All' },
                    { value: 'active', label: 'Active' },
                    { value: 'paused', label: 'Paused' },
                ]}
            />
        </FilterBar>
    );
};

export const NoActiveFilters = () => (
    <FilterBar search={<SearchField ariaLabel="Search orders" />}>
        <SegmentedControl
            ariaLabel="Period"
            options={[
                { value: 'week', label: 'This week' },
                { value: 'month', label: 'This month' },
            ]}
        />
    </FilterBar>
);
