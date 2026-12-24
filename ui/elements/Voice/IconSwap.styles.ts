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
            animation: ${popIn} 300ms var(--motion-spring-bouncy, ease-out) both;
        `}

    ${({ $state }) =>
        $state === 'leaving' &&
        css`
            position: absolute;
            inset: 0;
            align-items: center;
            justify-content: center;
            animation: ${popOut} 150ms var(--motion-ease-exit, ease-in) both;
        `}

    ${media.reducedMotion} {
        animation: none;

        ${({ $state }) => $state === 'leaving' && 'display: none;'}
    }
`;
