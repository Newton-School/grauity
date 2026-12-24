import React from 'react';

import Chip from '../Chip';
import { useFilterBarSlot } from './config';
import { StyledFilterChipName } from './FilterBar.styles';
import { FilterChipProps } from './types';

const FilterChip = ({
    filter: { label, value, icon },
    removeLabel,
    removeIcon,
    onRemove,
}: FilterChipProps) => {
    const slot = useFilterBarSlot();

    return (
        <Chip
            {...slot('chip')}
            size="medium"
            variant="neutral"
            textColor="var(--text-emphasis-primary-default, #16191d)"
            icon={icon}
            iconSize="14"
            dismissIcon={removeIcon}
            dismissLabel={removeLabel}
            onDismiss={onRemove}
        >
            {value === undefined ? (
                label
            ) : (
                <>
                    <StyledFilterChipName {...slot('chipName')}>
                        {label}
                    </StyledFilterChipName>{' '}
                    {value}
                </>
            )}
        </Chip>
    );
};

export default FilterChip;
