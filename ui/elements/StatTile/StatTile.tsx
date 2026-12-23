import React, { forwardRef, useId } from 'react';

import Card from '../Card';
import { Icon } from '../Icon';
import Placeholder from '../Placeholder';
import Typography from '../Typography';
import VisuallyHidden from '../VisuallyHidden';
import { EMPTY_VALUE, STAT_TILE_DIRECTION_MAPPING } from './constants';
import {
    StyledStatTileChange,
    StyledStatTileIcon,
    StyledStatTileLayout,
    StyledStatTileText,
    StyledStatTileValue,
} from './StatTile.styles';
import { StatTileChange, StatTileProps } from './types';

const SECONDARY_TEXT = 'var(--text-emphasis-secondary-default, #5b6271)';

const Change = ({ value, direction, color }: StatTileChange) => {
    const mapping = STAT_TILE_DIRECTION_MAPPING[direction];

    return (
        <StyledStatTileChange $color={color ?? mapping.color}>
            <Icon name={mapping.icon} size="16" color="currentColor" />
            <Typography
                as="span"
                variant="paragraph-sb-p4"
                color="currentColor"
            >
                <VisuallyHidden>{mapping.text} </VisuallyHidden>
                {value}
            </Typography>
        </StyledStatTileChange>
    );
};

const StatTile = forwardRef<HTMLDivElement, StatTileProps>((props, ref) => {
    const {
        label,
        value,
        change,
        helperText,
        icon,
        color = 'neutral',
        isLoading = false,
        padding = '16px',
        ...rest
    } = props;

    const labelId = useId();
    const hasValue = value !== null && value !== undefined && value !== '';

    return (
        <Card
            ref={ref}
            role="group"
            aria-labelledby={labelId}
            aria-busy={isLoading || undefined}
            padding={padding}
            {...rest}
        >
            <StyledStatTileLayout>
                {icon && (
                    <StyledStatTileIcon $color={color}>
                        <Icon name={icon} size="20" color="currentColor" />
                    </StyledStatTileIcon>
                )}
                <StyledStatTileText>
                    <span id={labelId}>
                        <Typography
                            as="span"
                            variant="paragraph-md-p3"
                            color={SECONDARY_TEXT}
                        >
                            {label}
                        </Typography>
                    </span>
                    <StyledStatTileValue>
                        {isLoading ? (
                            <>
                                <VisuallyHidden>Loading</VisuallyHidden>
                                <span aria-hidden="true">
                                    <Placeholder
                                        width="72px"
                                        height="20px"
                                        borderRadius="var(--corner-radius-4px, 4px)"
                                    />
                                </span>
                            </>
                        ) : (
                            <>
                                <Typography as="span" variant="heading-sb-h5">
                                    {hasValue ? value : EMPTY_VALUE}
                                </Typography>
                                {change && <Change {...change} />}
                            </>
                        )}
                    </StyledStatTileValue>
                    {helperText && (
                        <Typography
                            as="span"
                            variant="paragraph-md-p4"
                            color={SECONDARY_TEXT}
                        >
                            {helperText}
                        </Typography>
                    )}
                </StyledStatTileText>
            </StyledStatTileLayout>
        </Card>
    );
});

StatTile.displayName = 'StatTile';

export default StatTile;
