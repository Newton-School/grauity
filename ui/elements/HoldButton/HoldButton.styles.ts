import { css, styled } from 'styled-components';

import { media } from '../../foundations';
import Button from '../Button';
import { HoldState } from './types';

const FILL_RETURN_TIME = 250;

export const StyledHoldButton = styled(Button)<{ $state: HoldState }>`
    position: relative;
    isolation: isolate;
    overflow: hidden;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    -webkit-tap-highlight-color: transparent;

    ${({ $state }) =>
        $state === 'holding' &&
        css`
            transform: scale(0.98);
        `}

    ${media.reducedMotion} {
        transform: none;
    }
`;

export const StyledHoldFill = styled.span<{
    $state: HoldState;
    $duration: number;
    $isOnColor: boolean;
}>`
    --hold-fill: ${({ $isOnColor }) =>
        $isOnColor ? '#000000' : 'currentColor'};

    position: absolute;
    inset: 0;
    z-index: -1;
    background: color-mix(in srgb, var(--hold-fill) 26%, transparent);
    transform: translateX(-101%);
    transition: transform ${FILL_RETURN_TIME}ms
            var(--motion-ease-enter, ease-out),
        opacity 0s ${FILL_RETURN_TIME}ms;
    pointer-events: none;

    ${({ $state, $duration }) =>
        $state === 'holding' &&
        css`
            transform: none;
            transition: transform ${$duration}ms linear;
        `}

    ${({ $state }) =>
        $state === 'confirmed' &&
        css`
            transform: none;
            opacity: 0;
            transition: opacity 300ms ease-out;
        `}

    ${media.forcedColors} {
        background: Highlight;
    }
`;

export const StyledHoldText = styled.span`
    display: grid;
    justify-items: center;
`;

export const StyledHoldTextLayer = styled.span<{ $isVisible: boolean }>`
    grid-area: 1 / 1;
    opacity: ${({ $isVisible }) => ($isVisible ? 1 : 0)};
    transition: opacity 150ms ease;
`;
