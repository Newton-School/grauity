import React, { forwardRef } from 'react';

import { AVATAR_SIZE_MAPPING } from '../Avatar/constants';
import Card from '../Card';
import Placeholder from '../Placeholder';
import {
    StyledSkeletonCardHeader,
    StyledSkeletonRow,
    StyledSkeletonText,
} from './Skeleton.styles';
import SkeletonRoot from './SkeletonRoot';
import {
    SkeletonAvatarProps,
    SkeletonCardProps,
    SkeletonTableRowsProps,
    SkeletonTextProps,
} from './types';
import { getKeys } from './utils';

const LINE_RADIUS = 'var(--corner-radius-4px, 4px)';

export const SkeletonText = forwardRef<HTMLDivElement, SkeletonTextProps>(
    ({ widths, lines = widths?.length ?? 3, ...rest }, ref) => {
        const keys = getKeys(lines, 'line');

        return (
            <SkeletonRoot ref={ref} {...rest}>
                <StyledSkeletonText>
                    {keys.map((key, index) => (
                        <Placeholder
                            key={key}
                            width={
                                widths?.[index] ??
                                (index > 0 && index === keys.length - 1
                                    ? '60%'
                                    : '100%')
                            }
                            height="14px"
                            borderRadius={LINE_RADIUS}
                        />
                    ))}
                </StyledSkeletonText>
            </SkeletonRoot>
        );
    }
);

SkeletonText.displayName = 'NSSkeleton.Text';

export const SkeletonAvatar = forwardRef<HTMLDivElement, SkeletonAvatarProps>(
    ({ size = 'medium', ...rest }, ref) => {
        const { diameter } = AVATAR_SIZE_MAPPING[size];

        return (
            <SkeletonRoot ref={ref} {...rest}>
                <Placeholder
                    width={diameter}
                    height={diameter}
                    borderRadius="50%"
                />
            </SkeletonRoot>
        );
    }
);

SkeletonAvatar.displayName = 'NSSkeleton.Avatar';

export const SkeletonCard = forwardRef<HTMLDivElement, SkeletonCardProps>(
    ({ lines = 3, ...rest }, ref) => (
        <SkeletonRoot ref={ref} {...rest}>
            <Card>
                <StyledSkeletonCardHeader>
                    <SkeletonAvatar />
                    <SkeletonText lines={2} />
                </StyledSkeletonCardHeader>
                <SkeletonText lines={lines} />
            </Card>
        </SkeletonRoot>
    )
);

SkeletonCard.displayName = 'NSSkeleton.Card';

export const SkeletonTableRows = forwardRef<
    HTMLDivElement,
    SkeletonTableRowsProps
>(({ rows = 5, columns = 4, ...rest }, ref) => (
    <SkeletonRoot ref={ref} {...rest}>
        {getKeys(rows, 'row').map((rowKey) => (
            <StyledSkeletonRow key={rowKey}>
                {getKeys(columns, 'cell').map((cellKey) => (
                    <div key={cellKey}>
                        <Placeholder
                            width="60%"
                            height="14px"
                            borderRadius={LINE_RADIUS}
                        />
                    </div>
                ))}
            </StyledSkeletonRow>
        ))}
    </SkeletonRoot>
));

SkeletonTableRows.displayName = 'NSSkeleton.TableRows';
