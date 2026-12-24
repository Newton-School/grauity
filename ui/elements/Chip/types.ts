import React from 'react';
import { grauityIconSizeName } from 'ui/core';

import { StyledDivProps } from '../../../common/types';
import { ButtonIconPositions } from '../Button/types';
import { IconValue } from '../Icon';

export type ChipVariants =
    | 'neutral'
    | 'brand'
    | 'success'
    | 'error'
    | 'warning'
    | 'yellow'
    | 'purple'
    | 'disabled'
    | 'action-brand'
    | 'action-success'
    | 'action-error'
    | 'action-warning'
    | 'action-yellow'
    | 'action-purple';

export type ChipSizes = 'small' | 'medium' | 'large' | 'extra-large';

/**
 * Properties for the Chip component.
 */
export interface ChipProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'color' | 'onClick'> {
    /**
     * Variant of the chip.
     * @default 'brand'
     */
    variant?: ChipVariants;

    /**
     * Size of the chip.
     * @default 'medium'
     */
    size?: ChipSizes;

    /**
     * Flag to determine if the chip should have a border.
     * @default false
     */
    hasBorder?: boolean;

    /**
     * Text color of the chip.
     * @default null
     */
    textColor?: string;

    /**
     * Background color of the chip.
     * @default null
     */
    backgroundColor?: string;

    /**
     * Border color of the chip.
     * @default null
     */
    borderColor?: string;

    /**
     * Flag to determine if the chip should be rounded.
     * @default false
     * */
    rounded?: boolean;

    /**
     * Content to be displayed inside the chip.
     */
    children?: React.ReactNode;

    /**
     * Icon to be displayed in the Chip.
     * @default null
     * */
    icon?: IconValue;

    /**
     * Size of the icon
     * @default '12'
     * */
    iconSize?: grauityIconSizeName;

    /**
     * Position of the icon
     * @default 'left'
     * */
    iconPosition?: ButtonIconPositions;

    /**
     * Color of the icon
     * @default 'inherit'
     * */
    iconColor?: string;

    /**
     * Additional styles to be used over the element
     * @default {}
     * */
    style?: React.CSSProperties;

    /**
     * Additional className to be passed to the chip
     * @default ''
     */
    className?: string;

    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;

    onDismiss?: (event: React.MouseEvent<HTMLButtonElement>) => void;

    /**
     * Icon of the dismiss button.
     * @default 'close'
     */
    dismissIcon?: IconValue;

    /**
     * Accessible name of the dismiss button.
     * @default 'Remove' and the text of the chip
     */
    dismissLabel?: string;

    /**
     * Element or component for the root.
     * @default 'div'
     */
    as?: React.ElementType;
}

export interface StyledChip extends StyledDivProps {
    $variant?: ChipVariants;
    $size?: ChipSizes;
    $hasBorder?: boolean;
    $textColor?: string | null;
    $backgroundColor?: string | null;
    $borderColor?: string | null;
    $rounded?: boolean;
    $iconPosition?: ButtonIconPositions;
    $isInteractive?: boolean;
}

export interface StyledChipTextProps {
    $iconPosition?: ButtonIconPositions;
}

export interface StyledChipDismissProps {
    $iconPosition?: ButtonIconPositions;
}
