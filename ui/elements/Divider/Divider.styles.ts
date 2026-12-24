import { css, styled } from 'styled-components';

import { DividerOrientation, StyledDividerProps } from './types';

const SHORT_SIDE = '0 0 var(--spacing-16px, 16px)';

const fade = (orientation: DividerOrientation, side: 'before' | 'after') => {
    const directions = {
        horizontal: { before: 'left', after: 'right' },
        vertical: { before: 'top', after: 'bottom' },
    };
    return css`linear-gradient(to ${directions[orientation][side]}, #000, transparent)`;
};

export const StyledDivider = styled.div<StyledDividerProps>`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;

    ${({ $orientation }) =>
        $orientation === 'vertical'
            ? css`
                  flex-direction: column;
                  align-self: stretch;
                  min-height: 1em;
              `
            : css`
                  width: 100%;
              `}

    ${({ $hasLabel, $orientation, $variant, $color }) => css`
        &::before${$hasLabel ? ', &::after' : ''} {
            content: '';
            flex: 1;
            border: 0 ${$variant === 'dashed' ? 'dashed' : 'solid'} ${$color};
            border-width: ${$orientation === 'vertical'
        ? '0 0 0 1px'
        : '1px 0 0'};
        }
    `}

    ${({ $variant, $hasLabel, $orientation }) =>
        $variant === 'fade' &&
        css`
            &::before {
                mask-image: ${$hasLabel
        ? fade($orientation, 'before')
        : css`linear-gradient(to ${
            $orientation === 'vertical' ? 'bottom' : 'right'
        }, transparent, #000, transparent)`};
            }

            &::after {
                mask-image: ${fade($orientation, 'after')};
            }
        `}

    ${({ $align, $hasLabel }) =>
        $hasLabel &&
        $align !== 'center' &&
        css`
            &::${$align === 'start' ? 'before' : 'after'} {
                flex: ${SHORT_SIDE};
            }
        `}
`;
