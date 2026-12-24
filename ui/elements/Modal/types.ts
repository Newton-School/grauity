import type { Placement } from '@floating-ui/dom';
import { HTMLMotionProps } from 'framer-motion';
import React from 'react';

import { StyledDivProps } from '../../../common/types';
import { ButtonColors, ButtonVariants } from '../Button/types';

type ModalContentType = React.ReactNode;

export type ModalAnimationType =
    | false
    | 'slide'
    | 'slide-reverse'
    | 'fade'
    | 'emanate';

export type ModalStepTarget = string | React.RefObject<HTMLElement>;

export interface ModalStep {
    /**
     * Element of the page that the step points to: a CSS selector or a ref.
     * If one step has a target, the steps show as a tour of the page.
     * A step without a target, or with a target that is not on the page, shows in the centre.
     * */
    target?: ModalStepTarget;

    /**
     * Side of the target where the step shows
     *
     * Default: `bottom`
     * */
    placement?: Placement;

    /**
     * Banner for the modal, can be a valid React node
     * */
    banner?: ModalContentType;

    /**
     * Title for the modal, can be a valid React node
     * */
    title: ModalContentType;

    /**
     * Description for the modal, can be a string
     * */
    description?: string | null;

    /**
     * Body for the modal, can be a valid React node
     * */
    body?: ModalContentType;

    /**
     * Text for the next button
     *
     * Default in a tour: `Next`, and `Done` in the last step
     * */
    nextButtonText?: string;

    /**
     * Determines if the back button should be shown
     * Available choices: `true`, `false`
     *
     * Default: `false`, and `true` in a tour
     * */
    showBackButton?: boolean;

    /**
     * Variant for the button
     * */
    buttonVariant?: ButtonVariants | null;

    /**
     * Color for the button
     * */
    buttonColor?: ButtonColors | null;
}

export interface ModalProps {
    /**
     * Determines if the modal is open.
     * Available choices: `true`, `false`. Default is `false`
     * */
    isOpen: boolean;

    /**
     * Banner for the modal, can be a valid React node
     * */
    banner?: ModalContentType;

    /**
     * Title for the modal, can be a valid React node
     * */
    title?: ModalContentType;

    /**
     * Description for the modal, can be a string
     * */
    description?: string;

    /**
     * [DEPRECATED] Body for the modal, can be a valid React node
     *
     * @deprecated Use `children` instead
     * @see children
     * */
    body?: ModalContentType;

    /**
     * Body for the modal can also be passed as its children, it can be a valid React node.
     *
     * If `body` prop is provided, children will be rendered after it
     * @see body
     * */
    children?: ModalContentType;

    /**
     * Action for the modal, can be a valid React node
     * */
    action?: ModalContentType;

    /**
     * Determines if the modal should hide on click away.
     * Available choices: `true`, `false`
     *
     * Default: `false`
     * */
    hideOnClickAway: boolean;

    /**
     * Determines if the modal should blur the background.
     * Available choices: `true`, `false`
     *
     * Default: `false`
     * */
    blurBackground?: boolean;

    /**
     * [DEPRECATED] Callback function to be called when the modal is hidden
     *
     * @deprecated Use `onClose` instead
     * @see onClose
     * */
    onHide?: () => void;

    /**
     * Callback function to be called when the modal is to be closed
     * */
    onClose?: () => void;

    /**
     * Determines if the modal should be full width on mobile.
     * Available choices: `true`, `false`
     *
     * Default: `false`
     * */
    mobileBottomFullWidth?: boolean;

    /**
     * Padding for the modal
     *
     * Default: `20px`
     * */
    modalPadding?: string;

    /**
     * Margin for the modal body
     * */
    modalBodyMargin?: string;

    /**
     * Height of the modal
     *
     * Default: `auto`
     * */
    height?: string;

    /**
     * Width of the modal
     *
     * Default: `500px`
     * */
    width?: string;

    /**
     * Minimum height of the modal
     * */
    minHeight?: string;

    /**
     * Minimum width of the modal
     */
    minWidth?: string;

    /**
     * Maximum height of the modal
     *
     * Default: `95vh`
     * */
    maxHeight?: string;

    /**
     * Maximum width of the modal
     *
     * Default: `95vw`
     */
    maxWidth?: string;

    /**
     * Determines if the close button should be shown.
     *
     * Available choices: `true`, `false`
     *
     * Default: `false`
     * */
    showCloseButton?: boolean;

    /**
     * Determines if the modal should animate its opening and closing
     *
     * Available choices: `false`, `'slide'` `'slide-reverse'`, `'fade', 'emanate'`
     *
     * Default: `'fade'`
     * */
    animatePresence?: ModalAnimationType;

    /**
     * Click even object, to be passed by the onClick event for use with `emanate` modal animation
     * */
    clickEvent?: any;

    /**
     * Should focus on the first element in the modal
     * @default true
     */
    shouldFocusOnFirstElement?: boolean;

    /**
     * Flag to determine if the background scroll should be disabled.
     * @default true
     */
    shouldDisableScroll?: boolean;

    /**
     * Overflow for the modal, is applied to the main modal content container element
     * @default auto
     */
    overflow?: string;

    /**
     * Border for the modal. By default, it is `1px solid var(--border-subtle-primary-default, #e1e5ea)`
     * */
    border?: string;

    /**
     * Additional class name to be passed to the Modal.
     */
    className?: string;
}

export interface MultiStepModalProps {
    /**
     * Determines if the modal is open
     * Available choices: true, false
     *
     * Default: `false`
     * */
    isOpen?: boolean;

    /**
     * Modal steps
     * */
    modalSteps: ModalStep[];

    /**
     * Determines if the modal should show pagination if there are multiple modal steps
     * Available choices: true, false
     *
     * Default: `true`
     * */
    showModalStepsPagination?: boolean;

    /**
     * Determines if the modal should hide on click away
     * Available choices: true, false
     *
     * Default: `false`
     * */
    hideOnClickAway?: boolean;

    /**
     * Determines if the modal should blur the background
     * Available choices: true, false
     *
     * Default: `false`
     * */
    blurBackground?: boolean;

    /**
     * [DEPRECATED] Callback function to be called when the modal is hidden
     *
     * @deprecated Use `onClose` instead
     * @see onClose
     * */
    onHide?: () => void;

    /**
     * Callback function to be called when the modal is to be closed
     * */
    onClose?: () => void;

    /**
     * Callback function to be called when the final step is reached
     * */
    onFinalStep?: () => void;

    /**
     * Determines if the modal should be full width on mobile
     * Available choices: true, false
     *
     * Default: `false`
     * */
    mobileBottomFullWidth?: boolean;

    /**
     * Callback function to be called with the index of the new step when the step changes
     * */
    onStepChange?: (currentStep: number) => void;

    /**
     * Text for the back button
     *
     * Default: `Back`
     * */
    backButtonText?: string;

    /**
     * Determines if a tour shows a button to leave it before the last step
     * Available choices: true, false
     *
     * Default: `true`
     * */
    showSkipButton?: boolean;

    /**
     * Text for the skip button of a tour
     *
     * Default: `Skip`
     * */
    skipButtonText?: string;

    /**
     * Space in pixels between the target and the edge of its highlight in a tour
     *
     * Default: `6`
     * */
    highlightPadding?: number;

    /**
     * Determines if the modal buttons should be shown
     * Available choices: true, false
     *
     * Default: `true`
     * */
    showModalButtons?: boolean;

    /**
     * Determines if the modal header should be shown
     * Available choices: true, false
     *
     * Default: `true`
     * */
    showHeader?: boolean;

    /**
     * Padding for the modal
     * */
    modalPadding?: string;

    /**
     * Margin for the modal body
     * */
    modalBodyMargin?: string;

    /**
     * Width of the modal
     *
     * Default: `500px`, and `340px` in a tour
     * */
    width?: string;

    /**
     * Height of the modal
     *
     * Default: `auto`
     * */
    height?: string;

    /**
     * Minimum height of the modal
     *
     * */
    minHeight?: string;

    /**
     * Minimum width of the modal
     */
    minWidth?: string;

    /**
     * Maximum height of the modal
     *
     * Default: `95vh`
     * */
    maxHeight?: string;

    /**
     * Maximum width of the modal
     *
     * Default: `95vw`
     */
    maxWidth?: string;

    /**
     * Determines if the close button should be shown
     *
     * Available choices: true, false
     *
     * NOTE: If Modal has a banner, the close button will be hidden by default
     *
     * Default: `false`
     * */
    showCloseButton?: boolean;

    /**
     * Ref for the modal
     * */
    modalRef?: React.MutableRefObject<any>;

    /**
     * Value of `animatePresence` prop to be passed to the Modal component
     *
     * Available choices: `false`, `'slide'` `'slide-reverse'`, `'fade'`
     *
     * Default: `'fade'`
     * */
    animatePresence?: ModalAnimationType;
}

export interface StepTourProps
    extends Pick<
        MultiStepModalProps,
        | 'modalSteps'
        | 'showModalStepsPagination'
        | 'showSkipButton'
        | 'showCloseButton'
        | 'hideOnClickAway'
        | 'skipButtonText'
        | 'backButtonText'
        | 'highlightPadding'
        | 'width'
        | 'modalPadding'
        | 'modalRef'
        | 'animatePresence'
    > {
    currentStep: number;
    onNext: () => void;
    onBack: () => void;
    onClose: () => void;
}

export interface StyleData {
    position?: string;
    backgroundColor?: string;
}

export interface ModalMainProps extends StyledDivProps {
    overflow?: string;
}

export interface ModalBannerProps extends StyledDivProps {}

export interface ModalDividerProps extends StyledDivProps {}

// Components interface for ModalContainer
export interface StyledModalContainerProps extends StyledDivProps {
    $width?: React.CSSProperties['width'];
    $height?: React.CSSProperties['height'];
    $minHeight?: React.CSSProperties['minHeight'];
    $minWidth?: React.CSSProperties['minWidth'];
    $maxHeight?: React.CSSProperties['maxHeight'];
    $maxWidth?: React.CSSProperties['maxWidth'];
    $mobileBottomFullWidth?: boolean;
    $modalPadding?: React.CSSProperties['padding'];
    $border?: React.CSSProperties['border'];
}
export interface ModalContainerProps
    extends StyledDivProps,
        Omit<HTMLMotionProps<'div'>, 'children'> {
    width?: React.CSSProperties['width'];
    height?: React.CSSProperties['height'];
    minHeight?: React.CSSProperties['minHeight'];
    minWidth?: React.CSSProperties['minWidth'];
    maxHeight?: React.CSSProperties['maxHeight'];
    maxWidth?: React.CSSProperties['maxWidth'];
    mobileBottomFullWidth?: boolean;
    modalPadding?: React.CSSProperties['padding'];
    border?: React.CSSProperties['border'];
}

export interface StyledModalActionProps extends StyledDivProps {
    $justifyContent?: React.CSSProperties['justifyContent'];
}

export interface ModalActionProps extends StyledDivProps {
    justifyContent?: React.CSSProperties['justifyContent'];
}

// Components interface for ModalTitle
export interface ModalTitleProps
    extends React.HTMLAttributes<HTMLHeadingElement> {}

// Components interface for ModalDescription
export interface ModalDescriptionProps
    extends React.HTMLAttributes<HTMLDivElement> {}

// Components interface for ModalBody
export interface ModalBodyProps extends StyledDivProps {
    modalBodyMargin?: React.CSSProperties['margin'];
}
export interface StyledModalBodyProps {
    $modalBodyMargin?: React.CSSProperties['margin'];
}

// Components interface for ModalBodyMain
export interface ModalBodyMainProps {
    children: React.ReactNode;
    $overflow?: string;
}

// Components interface for ModalPaginationItemProps
export interface ModalPaginationItemProps {
    $active: boolean;
    onClick: () => void;
}

export interface ConfirmationDialogProps {
    /**
     * Determines if the modal is open
     * */
    isOpen: boolean;

    /**
     * Text for the cancel button
     * */
    cancelText?: string;

    /**
     * Text for the confirm button
     * */
    confirmText?: string;

    /**
     * Callback function to be called when the cancel button is clicked
     * */
    onCancel: () => void;

    /**
     * Callback function to be called when the confirm button is clicked
     * */
    onConfirm: () => void;

    /**
     * Banner for the modal, can be a valid React node
     * */
    banner?: ModalContentType;

    /**
     * Title for the modal, can be a valid React node
     * */
    title?: ModalContentType;

    /**
     * Description for the modal, can be a string
     * */
    description?: string;

    /**
     * Body for the modal, can be a valid React node
     * */
    body?: ModalContentType;

    /**
     * Variant for the cancel button
     * */
    cancelButtonVariant?: ButtonVariants;

    /**
     * Color for the cancel button
     * */
    cancelButtonColor?: ButtonColors;

    /**
     * Variant for the confirm button
     * */
    confirmButtonVariant?: ButtonVariants;

    /**
     * Color for the confirm button
     * */
    confirmButtonColor?: ButtonColors;

    /**
     * Determines if the close button should be shown
     * Available choices: `true`, `false`
     *
     * Default: `false`
     * */
    showCloseButton?: boolean;

    /**
     * Determines if the modal should hide on click away
     * Available choices: `true`, `false`
     *
     * Default: `false`
     * */
    hideOnClickAway?: boolean;

    /**
     * Determines if the modal should blur the background
     * Available choices: `true`, `false`
     *
     * Default: `false`
     * */
    blurBackground?: boolean;

    /**
     * Determines if the modal should be at bottom with full width on mobile
     * Available choices: `true`, `false`
     *
     * Default: `false`
     * */
    mobileBottomFullWidth?: boolean;

    /**
     * Determines if the modal should animate its opening and closing
     *
     * Available choices: `false`, `'slide'` `'slide-reverse'`, `'fade'`
     *
     * Default: `'fade'`
     * */
    animatePresence?: ModalAnimationType;

    /**
     * Click event
     * */
    clickEvent?: any;

    /**
     * Height of the modal
     *
     * Default: `auto`
     * */
    height?: string;

    /**
     * Width of the modal
     *
     * Default: `auto`
     * */
    width?: string;

    /**
     * Minimum height of the modal
     * */
    minHeight?: string;

    /**
     * Minimum width of the modal
     */
    minWidth?: string;

    /**
     * Maximum height of the modal
     *
     * Default: `95vh`
     * */
    maxHeight?: string;

    /**
     * Maximum width of the modal
     *
     * Default: `95vw`
     */
    maxWidth?: string;
}
