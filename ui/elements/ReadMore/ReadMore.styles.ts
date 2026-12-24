import { css, styled } from 'styled-components';

import Button from '../Button';
import { StyledReadMoreContentProps } from './types';

export const StyledReadMore = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-8px, 8px);
    min-width: 0;
`;

export const StyledReadMoreContent = styled.div<StyledReadMoreContentProps>`
    width: 100%;
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-22px, 22px);
    letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    overflow-wrap: anywhere;

    &[data-clamped='true'] {
        display: -webkit-box;
        overflow: hidden;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: ${({ $lines }) => $lines};

        ${({ $showFade }) =>
        $showFade &&
            css`
                text-overflow: clip;
                mask-image: linear-gradient(
                    to top,
                    rgba(0, 0, 0, 0.12),
                    #000 44px
                );
            `}
    }
`;

export const StyledReadMoreToggle = styled(Button)`
    min-height: 24px;
`;
