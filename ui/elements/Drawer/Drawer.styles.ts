import { m } from 'framer-motion';
import { css, styled } from 'styled-components';

import {
    ELEVATIONS,
    focusRing,
    media,
    SURFACES,
    whenLook,
} from '../../foundations';
import {
    DRAWER_OVERPULL_FILL,
    DRAWER_RADIUS,
    GRIP_OVERLAP,
    GRIP_SIZE,
} from './constants';
import {
    DrawerSide,
    StyledDrawerContentProps,
    StyledDrawerGripProps,
    StyledDrawerProps,
} from './types';

const DRAWER_BACKGROUND = 'var(--bg-subtle-primary-default, #ffffff)';

const isSideways = (position: DrawerSide) =>
    position === 'left' || position === 'right';

const OUTSIDE_X = `calc(min(100%, 100vw - ${
    GRIP_SIZE - GRIP_OVERLAP
}px) - ${GRIP_OVERLAP}px)`;
const OUTSIDE_Y = `calc(min(100%, 100vh - ${
    GRIP_SIZE - GRIP_OVERLAP
}px) - ${GRIP_OVERLAP}px)`;

const GRIP_PLACEMENTS: Record<DrawerSide, string> = {
    left: `left: ${OUTSIDE_X};`,
    right: `right: ${OUTSIDE_X};`,
    top: `top: ${OUTSIDE_Y};`,
    bottom: `bottom: ${OUTSIDE_Y};`,
};

export const StyledDrawerPill = styled.span<{ $isSideways: boolean }>`
    display: block;
    width: ${({ $isSideways }) => ($isSideways ? '4px' : '36px')};
    height: ${({ $isSideways }) => ($isSideways ? '48px' : '4px')};
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--alpha-80, rgba(255, 255, 255, 0.8));
    box-shadow: ${ELEVATIONS.control};
    transition: transform var(--motion-duration-200ms, 200ms)
        var(--motion-spring-standard, ease-out);

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledDrawerGrip = styled.div<StyledDrawerGripProps>`
    position: absolute;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    outline: none;
    touch-action: none;
    -webkit-user-select: none;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    cursor: ${({ $isSeparator }) => ($isSeparator ? 'col-resize' : 'grab')};

    ${({ $position }) => GRIP_PLACEMENTS[$position]}

    ${({ $position, $isSeparator }) =>
        isSideways($position)
            ? css`
                  top: ${$isSeparator ? 0 : 'calc(50% - 48px)'};
                  width: ${GRIP_SIZE}px;
                  height: ${$isSeparator ? '100%' : '96px'};
              `
            : css`
                  left: calc(50% - 48px);
                  width: 96px;
                  height: ${GRIP_SIZE}px;
              `}

    ${media.hover} {
        &:hover ${StyledDrawerPill} {
            transform: scale(1.125);
        }
    }

    &[data-swiping] ${StyledDrawerPill} {
        background: var(--bg-emphasis-brand-default, #0673f9);
        transform: scale(1.25);
    }

    &:focus-visible > * {
        ${focusRing}
        outline-offset: 2px;
    }
`;

export const StyledDrawer = styled(m.div)<StyledDrawerProps>`
    width: ${({ $width }) => $width};
    height: 100vh;
    background: ${DRAWER_BACKGROUND};
    backdrop-filter: var(--backdrop-filter, none);
    overflow: hidden;
    z-index: var(--z-index-drawer, 1300);

    position: absolute;
    ${({ $position }) => ($position === 'bottom' ? 'bottom: 0;' : 'top: 0;')}
    ${({ $position }) => ($position === 'right' ? 'right: 0;' : 'left: 0;')}

    @supports (height: 100dvh) {
        height: 100dvh;
    }

    ${({ $position, $height }) =>
        !isSideways($position) &&
        css`
            width: 100%;
            height: ${$height};

            @supports (height: 100dvh) {
                height: ${$height};
            }
        `}

    ${whenLook(css`
        box-shadow: 0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.popover};
    `)}

    ${({ $isMovable, $position }) =>
        $isMovable &&
        css`
            overflow: visible;
            color: var(--text-emphasis-primary-default, #16191d);
            border-radius: ${DRAWER_RADIUS[$position]};
            box-shadow: ${DRAWER_OVERPULL_FILL[$position]} 0 0
                    ${DRAWER_BACKGROUND},
                0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.popover};

            &[data-dragging] {
                cursor: grabbing;
                -webkit-user-select: none;
                user-select: none;
            }

            &[data-dragging] ${StyledDrawerGrip} {
                cursor: grabbing;
            }

            &[data-dragging] ${StyledDrawerPill} {
                transform: scale(1.25);
            }
        `}

    ${({ $fullScreen }) =>
        $fullScreen &&
        css`
            width: 100vw;
            height: 100vh;
            border-radius: 0;

            @supports (height: 100dvh) {
                height: 100dvh;
            }
        `};

    ${({ $isColumn }) =>
        $isColumn &&
        css`
            display: flex;
            flex-direction: column;
            font-family: var(--font-family, 'Mona Sans');
        `};
`;

export const StyledDrawerContent = styled.div<StyledDrawerContentProps>`
    width: 100%;
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;

    ${({ $width }) =>
        $width &&
        css`
            width: ${$width};
        `};

    ${({ $radius }) =>
        $radius &&
        css`
            border-radius: ${$radius};
        `}
`;
