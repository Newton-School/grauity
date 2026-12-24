import { css, styled } from 'styled-components';

import {
    ELEVATIONS,
    focusRing,
    media,
    raisedSurface,
    SURFACES,
} from '../../foundations';
import { SORTABLE_SIZES } from './constants';
import {
    SortableListOrientation,
    SortableListSize,
    SortableListVariant,
    StyledSortableListProps,
} from './types';

const SPRING =
    'var(--motion-duration-300ms, 300ms) var(--motion-spring-standard, cubic-bezier(0.4, 0, 0, 1))';

const LIFTED_SHADOWS = {
    raised: `${ELEVATIONS.lift}, ${ELEVATIONS.popover}`,
    divided: `0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.lift}, ${ELEVATIONS.popover}`,
};

const DIVIDER_PLACES = {
    vertical: 'top: 0; right: 0; left: 0; height: 1px;',
    horizontal: 'top: 0; bottom: 0; left: 0; width: 1px;',
};

export const StyledSortableList = styled.div`
    --sortable-lift-scale: 1.02;

    box-sizing: border-box;
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledSortableTrack = styled.div<StyledSortableListProps>`
    position: relative;
    isolation: isolate;

    ${({ $orientation }) =>
        $orientation === 'horizontal' &&
        css`
            width: max-content;
            min-width: 100%;
        `}

    ${({ $variant }) =>
        $variant === 'divided' &&
        css`
            ${raisedSurface}
            border-radius: var(--corner-radius-12px, 12px);
        `}
`;

export const StyledSortableItems = styled.ul<{
    $orientation: SortableListOrientation;
    $gap: string;
}>`
    display: flex;
    flex-direction: ${({ $orientation }) =>
        $orientation === 'vertical' ? 'column' : 'row'};
    gap: ${({ $gap }) => $gap};
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledSortableWell = styled.div<{
    $variant: SortableListVariant;
}>`
    position: absolute;
    box-sizing: border-box;
    border-radius: var(--corner-radius-12px, 12px);
    background: ${SURFACES.sunken};
    box-shadow: inset 0 0 0 1px ${SURFACES.line};
    opacity: 0;
    pointer-events: none;

    &[data-visible='true'] {
        opacity: 1;
        transition: transform ${SPRING};
    }

    ${media.reducedMotion} {
        &[data-visible='true'] {
            transition: none;
        }
    }
`;

export const StyledSortableActions = styled.span<{ $isStacked: boolean }>`
    display: flex;
    flex: none;
    flex-direction: ${({ $isStacked }) => ($isStacked ? 'column' : 'row')};
    margin: calc(-1 * var(--spacing-8px, 8px)) 0;

    ${media.hover} {
        opacity: 0;
        transition: opacity var(--motion-control-hover, 100ms ease);
    }
`;

const controlStyles = css`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 24px;
    padding: 0;
    border: 0;
    border-radius: var(--corner-radius-8px, 8px);
    background: transparent;
    color: var(--text-emphasis-secondary-default, #5b6271);
    outline: none;
    -webkit-tap-highlight-color: transparent;
    transition: background-color var(--motion-control-hover, 100ms ease),
        color var(--motion-control-hover, 100ms ease),
        opacity var(--motion-control-hover, 100ms ease);

    &:hover {
        background: ${SURFACES.track};
        color: var(--text-emphasis-primary-default, #16191d);
    }

    &:focus-visible {
        ${focusRing}
    }

    &:disabled,
    &[aria-disabled='true'] {
        background: transparent;
        color: var(--text-emphasis-secondary-default, #5b6271);
        cursor: not-allowed;
        opacity: 0.35;
    }
`;

export const StyledSortableHandle = styled.button`
    ${controlStyles}
    height: 32px;
    cursor: grab;
    touch-action: none;

    &:active:not(:disabled) {
        background: ${SURFACES.track};
        cursor: grabbing;
    }
`;

export const StyledSortableAction = styled.button`
    ${controlStyles}
    width: 24px;
    height: 24px;
    cursor: pointer;

    &:active:not([aria-disabled='true']) {
        transform: scale(var(--motion-press-scale, 0.97));
    }
`;

export const StyledSortableContent = styled.div`
    flex: 1;
    min-width: 0;
`;

export const StyledSortableSurface = styled.div<{
    $variant: SortableListVariant;
    $size: SortableListSize;
    $isLifted: boolean;
    $isWholeDraggable: boolean;
}>`
    position: relative;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    height: 100%;
    border-radius: var(--corner-radius-12px, 12px);
    outline: none;
    transition: transform ${SPRING},
        box-shadow var(--motion-control-press, 150ms ease-out),
        background-color var(--motion-control-press, 150ms ease-out);

    ${media.reducedMotion} {
        transition: none;
    }

    gap: ${({ $size }) => SORTABLE_SIZES[$size].gap};

    ${({ $variant, $size }) =>
        $variant !== 'plain' &&
        css`
            min-height: ${SORTABLE_SIZES[$size].minHeight};
            padding: ${SORTABLE_SIZES[$size].padding};

            & > ${StyledSortableHandle} {
                margin-left: ${SORTABLE_SIZES[$size].controlOffset};
            }

            & > ${StyledSortableActions} {
                margin-right: ${SORTABLE_SIZES[$size].controlOffset};
            }
        `}

    ${({ $variant }) => $variant === 'raised' && raisedSurface}

    ${({ $isWholeDraggable }) =>
        $isWholeDraggable &&
        css`
            cursor: grab;
            user-select: none;
            -webkit-user-select: none;
            -webkit-touch-callout: none;

            &:focus-visible {
                ${focusRing}
            }
        `}

    ${({ $isLifted, $variant }) =>
        $isLifted &&
        css`
            transform: scale(var(--sortable-lift-scale, 1.02))
                rotate(var(--sortable-tilt, 0deg));

            ${$variant !== 'plain' &&
            css`
                background: ${SURFACES.overlay};
                box-shadow: ${LIFTED_SHADOWS[$variant]};
            `}
        `}
`;

export const StyledSortableItem = styled.li<{
    $orientation: SortableListOrientation;
    $variant: SortableListVariant;
    $isLifted: boolean;
}>`
    position: relative;
    z-index: ${({ $isLifted }) => ($isLifted ? 3 : 0)};
    flex: none;
    min-width: 0;
    margin: 0;
    transition: transform ${SPRING},
        z-index 0s linear var(--motion-duration-300ms, 300ms);

    ${({ $isLifted }) => $isLifted && `transition: transform ${SPRING};`}

    ${media.reducedMotion} {
        transition: none;
    }

    ${media.hover} {
        &:hover
            ${StyledSortableActions},
            &:focus-within
            ${StyledSortableActions} {
            opacity: 1;
        }
    }

    [data-sorting='true'] && ${StyledSortableActions} {
        opacity: 0;
    }

    ${({ $variant, $orientation }) =>
        $variant === 'divided' &&
        css`
            & + &::before {
                content: '';
                position: absolute;
                ${DIVIDER_PLACES[$orientation]}
                background: ${SURFACES.line};
                transition: opacity var(--motion-control-press, 150ms ease-out);
            }

            [data-sorting='true'] & + &::before {
                opacity: 0;
            }
        `}
`;
