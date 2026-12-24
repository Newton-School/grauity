import React from 'react';

import {
    grauityFlippedChoiceName,
    grauityIconName,
    grauityIconSizeName,
    grauityRotatedChoiceName,
} from '../../core';

type IconVariant = 'line' | 'duotone';

type IconAnimation =
    | 'auto'
    | 'pop'
    | 'nudge-right'
    | 'nudge-left'
    | 'nudge-up'
    | 'nudge-down'
    | 'turn'
    | 'swing'
    | 'shake'
    | 'beat';

interface StyledIconProps {
    $size: number;
    $color: string;
    $isDuotone?: boolean;
    $animation?: Exclude<IconAnimation, 'auto'> | null;
}

interface IconProps extends React.HTMLAttributes<HTMLElement> {
    /**
     * Icon can have the aria hidden attribute
     * */
    ariaHidden?: string;

    /**
     * Icon can have the aria label attribute
     * */
    ariaLabel?: string;

    /**
     * An element type to render as (string or function).
     * */
    as?: React.ElementType;

    /**
     * Format the icon to appear bordered
     * */
    bordered?: boolean;

    /**
     * Format the icon to appear circular
     * */
    circular?: boolean;

    /**
     * Color of the icon
     * */
    color?: string;

    /**
     * Additional classes to be added to the component
     * */
    className?: string;

    /**
     * Show that the icon is inactive
     * */
    disabled?: boolean;

    /**
     * Fitted, without space to left or right of Icon
     * */
    fitted?: boolean;

    /**
     * Icon can be flipped
     * */
    flipped?: grauityFlippedChoiceName;

    /**
     * The colors of the icon can be inverted in case of used with border
     * * */
    inverted?: boolean;

    /**
     * Icon can be formatted as a link
     * */
    link?: boolean;

    /**
     * Icon can be used as a simple loader
     * */
    loading?: boolean;

    /**
     * Movement of the icon while the pointer is on the button, link or row
     * around it. "auto" selects a movement that fits the name of the icon.
     * */
    animation?: IconAnimation;

    /**
     * Name of the icon
     * */
    name: grauityIconName;

    /**
     * Icon can be rotated
     * */
    rotated?: grauityRotatedChoiceName;

    /**
     * Size of the icon
     * */
    size?: grauityIconSizeName;

    /**
     * "duotone" adds a soft fill of the same color behind the lines
     * */
    variant?: IconVariant;

    /**
     * Additional styles to be used over the element
     * */
    style?: React.CSSProperties;
}

type IconValue = grauityIconName | React.ReactElement | null;

interface IconSlotProps extends Omit<IconProps, 'name'> {
    icon?: IconValue;
    isDrawn?: boolean;
}

export {
    type IconAnimation,
    type IconProps,
    type IconSlotProps,
    type IconValue,
    type IconVariant,
    type StyledIconProps,
};
