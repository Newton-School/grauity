import { css, styled } from 'styled-components';

import { StyledVisuallyHiddenProps } from './types';

const hiddenStyles = css`
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
`;

export const StyledVisuallyHidden = styled.span<StyledVisuallyHiddenProps>`
    ${({ $isFocusable }) =>
        $isFocusable
            ? css`
                  &:not(:focus):not(:focus-within) {
                      ${hiddenStyles}
                  }
              `
            : hiddenStyles}
`;
