import React from 'react';

import { AvatarSize } from '../Avatar/types';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    label?: string;
}

type SkeletonRecipeProps = Omit<SkeletonProps, 'children'>;

export interface SkeletonTextProps extends SkeletonRecipeProps {
    lines?: number;
}

export interface SkeletonAvatarProps extends SkeletonRecipeProps {
    size?: AvatarSize;
}

export interface SkeletonCardProps extends SkeletonRecipeProps {
    lines?: number;
}

export interface SkeletonTableRowsProps extends SkeletonRecipeProps {
    rows?: number;
    columns?: number;
}
