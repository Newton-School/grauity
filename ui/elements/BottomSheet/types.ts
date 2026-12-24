import React from 'react';

import { StyledDivProps } from '../../../common/types';

export type BottomSheetCloseReason =
    | 'escape'
    | 'overlay'
    | 'close-button'
    | 'pull-down';

export interface BottomSheetProps {
    /**
     * The content to be displayed inside the BottomSheet.
     */
    children?: React.ReactNode;

    /**
     * Determines whether the BottomSheet is open or closed.
     * @default false
     */
    isOpen?: boolean;

    /**
     * Callback function to be called when the BottomSheet is requested to be closed.
     * @default () => {}
     */
    onClose?: () => void;

    /**
     * If true, the BottomSheet will take up the full screen.
     * @default false
     */
    fullScreen?: boolean;

    /**
     * If true, the BottomSheet will close when the backdrop is clicked.
     * @default true
     */
    closeOnBackdropClick?: boolean;

    /**
     * The height of the BottomSheet.
     * @default '50%'
     */
    height?: string;

    /**
     * If true, a drag handle will be shown at the top of the BottomSheet.
     * @default true
     */
    showDragHandle?: boolean;

    /**
     * If true, the BottomSheet will close when pulled down.
     * @default true
     */
    closeOnPullDown?: boolean;

    /**
     * Additional class name to be passed to the BottomSheet.
     */
    className?: string;

    /**
     * Should focus on the first element in the bottomsheet
     * @default true
     */
    shouldFocusOnFirstElement?: boolean;

    /**
     * Flag to determine if the background scroll should be disabled.
     * @default true
     */
    shouldDisableScroll?: boolean;

    title?: React.ReactNode;

    showCloseButton?: boolean;

    /**
     * Accessible name of the close button
     *
     * @default 'Close'
     * */
    closeLabel?: string;

    closeOnEscape?: boolean;

    onCloseWithReason?: (reason: BottomSheetCloseReason) => void;

    ariaLabel?: string;

    snapPoints?: number[];

    activeSnapPoint?: number;

    defaultSnapPoint?: number;

    onSnapPointChange?: (snapPoint: number) => void;

    isContentDraggable?: boolean;

    closeThreshold?: number;

    dragHandle?: React.ReactNode;

    dragHandleLabel?: string;

    isModal?: boolean;
}

export interface StyledBottomSheetProps extends StyledDivProps {
    $isOpen?: boolean;
    $height: string;
    $fullScreen?: boolean;
    $isColumn?: boolean;
    $hasSnapPoints?: boolean;
}

export interface StyledDragHandleContainerProps extends StyledDivProps {
    $showHeader?: boolean;
    $isDraggable?: boolean;
    $hasSnapPoints?: boolean;
}

export interface StyledBottomSheetContentProps extends StyledDivProps {
    $isColumn?: boolean;
    $height?: string;
    $hasSnapPoints?: boolean;
}
