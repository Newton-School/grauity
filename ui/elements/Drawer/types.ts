import React from 'react';

import { StyledDivProps } from '../../../common/types';

export enum DrawerPosition {
    LEFT = 'left',
    RIGHT = 'right',
    TOP = 'top',
    BOTTOM = 'bottom',
}

export type DrawerSide = `${DrawerPosition}`;

export type DrawerCloseReason = 'escape' | 'overlay' | 'close-button' | 'swipe';

export interface DrawerProps {
    /**
     * The content to be displayed inside the Drawer.
     */
    children?: React.ReactNode;

    /**
     * Determines whether the Drawer is open or closed.
     * @default false
     */
    isOpen?: boolean;

    /**
     * Callback function to be called when the Drawer is requested to be closed.
     * @default () => {}
     */
    onClose?: () => void;

    /**
     * If true, the Drawer will take up the full screen.
     * @default false
     */
    fullScreen?: boolean;

    /**
     * If true, the Drawer will close when the backdrop is clicked.
     * @default true
     */
    closeOnBackdropClick?: boolean;

    /**
     * The width of the Drawer.
     * @default '30%'
     */
    width?: string;

    height?: string;

    /**
     * The side from which the Drawer opens.
     * @default 'left'
     */
    position?: DrawerSide;

    /**
     * Additional class name to be passed to the Drawer.
     */
    className?: string;

    /**
     * Should focus on the first element in the drawer
     * @default true
     */
    shouldFocusOnFirstElement?: boolean;

    /**
     * Flag to determine if the background scroll should be disabled.
     * @default true
     */
    shouldDisableScroll?: boolean;

    /**
     * Custom styles to override drawer styling
     */
    styles?: React.CSSProperties;

    title?: React.ReactNode;

    showCloseButton?: boolean;

    /**
     * Accessible name of the close button
     *
     * @default 'Close'
     * */
    closeLabel?: string;

    closeOnEscape?: boolean;

    onCloseWithReason?: (reason: DrawerCloseReason) => void;

    ariaLabel?: string;

    isDraggable?: boolean;

    closeThreshold?: number;

    showDragHandle?: boolean;

    dragHandle?: React.ReactNode;

    dragHandleLabel?: string;

    isResizable?: boolean;

    minWidth?: number;

    maxWidth?: number;

    onWidthChange?: (width: number) => void;
}

export interface StyledDrawerProps extends StyledDivProps {
    $isOpen?: boolean;
    $width: string;
    $height: string;
    $fullScreen?: boolean;
    $position: DrawerSide;
    $isColumn?: boolean;
    $isMovable?: boolean;
}

export interface StyledDrawerContentProps extends StyledDivProps {
    $width?: string;
    $radius?: string;
}

export interface StyledDrawerGripProps extends StyledDivProps {
    $position: DrawerSide;
    $isSeparator?: boolean;
}

export interface UseDrawerResizeParams {
    panelRef: React.RefObject<HTMLElement>;
    isEnabled: boolean;
    position: DrawerSide;
    width: string;
    minWidth: number;
    maxWidth: number;
    onWidthChange?: (width: number) => void;
}
