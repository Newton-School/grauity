import { css, styled } from 'styled-components';

import { StyledDividerProps } from './types';

const LINE = '1px solid var(--border-subtle-primary-default, #e1e5ea)';

export const StyledDivider = styled.div<StyledDividerProps>`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;

    ${({ $hasLabel }) => css`
        &::before${$hasLabel ? ', &::after' : ''} {
            content: '';
            flex: 1;
        }
    `}

    ${({ $orientation }) =>
        $orientation === 'vertical'
            ? css`
                  flex-direction: column;
                  align-self: stretch;
                  min-height: 1em;

                  &::before,
                  &::after {
                      border-left: ${LINE};
                  }
              `
            : css`
                  width: 100%;

                  &::before,
                  &::after {
                      border-top: ${LINE};
                  }
              `}
`;
