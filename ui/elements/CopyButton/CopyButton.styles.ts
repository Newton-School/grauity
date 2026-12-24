import { css, styled } from 'styled-components';

import { media, settle } from '../../foundations';

export type CopyState = 'idle' | 'copied' | 'failed';

const STATE_COLORS: Record<CopyState, string> = {
    idle: 'inherit',
    copied: 'var(--text-emphasis-success-default, #007a51)',
    failed: 'var(--text-emphasis-error-default, #d22d3a)',
};

export const StyledCopyIcon = styled.span<{
    $state: CopyState;
    $isTinted: boolean;
}>`
    display: inline-flex;
    color: ${({ $state, $isTinted }) =>
        $isTinted ? STATE_COLORS[$state] : 'inherit'};

    ${({ $state }) =>
        $state !== 'idle' &&
        css`
            animation: ${settle} var(--motion-mark-enter, 300ms ease-out);

            ${media.reducedMotion} {
                animation: none;
            }
        `}
`;
