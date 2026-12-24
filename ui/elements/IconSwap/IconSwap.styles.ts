import { css, styled } from 'styled-components';

import { media, popIn, popOut } from '../../foundations';

export const StyledIconSwap = styled.span`
    position: relative;
    display: inline-flex;
    flex: none;
`;

export const StyledSwapLayer = styled.span<{
    $state: 'still' | 'entering' | 'leaving';
}>`
    display: inline-flex;

    ${({ $state }) =>
        $state === 'entering' &&
        css`
            animation: ${popIn} var(--motion-mark-enter, 300ms ease-out) both;
        `}

    ${({ $state }) =>
        $state === 'leaving' &&
        css`
            position: absolute;
            inset: 0;
            align-items: center;
            justify-content: center;
            animation: ${popOut} var(--motion-mark-exit, 150ms ease-in) both;
        `}

    ${media.reducedMotion} {
        animation: none;

        ${({ $state }) => $state === 'leaving' && 'display: none;'}
    }
`;
