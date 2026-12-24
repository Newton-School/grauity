import { css, styled } from 'styled-components';

import { media } from '../../foundations';
import Button from '../Button';

type HoldState = 'idle' | 'holding' | 'done';

export const StyledHoldButton = styled(Button)<{ $state: HoldState }>`
    position: relative;
    isolation: isolate;
    overflow: hidden;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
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
    background: linear-gradient(
        90deg,
        color-mix(in srgb, var(--hold-fill) 14%, transparent),
        color-mix(in srgb, var(--hold-fill) 34%, transparent)
    );
    transform: translateX(-101%);
    transition: transform var(--motion-lift, 250ms ease-out),
        opacity var(--motion-lift, 250ms ease-out);
    pointer-events: none;

    &::after {
        content: '';
        position: absolute;
        inset: 0 0 0 auto;
        width: 2px;
        background: currentColor;
        opacity: 0.8;
    }

    ${({ $state, $duration }) =>
        $state === 'holding' &&
        css`
            transform: none;
            transition: transform ${$duration}ms linear;
        `}

    ${({ $state }) =>
        $state === 'done' &&
        css`
            transform: none;
            opacity: 0;
        `}

    ${media.forcedColors} {
        background: Highlight;
    }
`;

export const StyledHoldLabel = styled.span`
    display: grid;

    & > * {
        grid-area: 1 / 1;
        text-align: center;
        transition: opacity var(--motion-control-press, 150ms ease-out),
            transform var(--motion-release, 400ms ease-out);
    }

    & > [data-hidden] {
        opacity: 0;
        transform: translateY(var(--motion-distance-8px, 8px));
    }
`;
