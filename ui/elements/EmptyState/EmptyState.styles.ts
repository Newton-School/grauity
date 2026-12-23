import { styled } from 'styled-components';

import { EMPTY_STATE_SIZE_MAPPING } from './constants';
import { StyledEmptyStateIconProps, StyledEmptyStateProps } from './types';

export const StyledEmptyState = styled.div<StyledEmptyStateProps>`
    display: flex;
    flex-direction: column;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    gap: ${({ $size }) => EMPTY_STATE_SIZE_MAPPING[$size].gap};
    padding: ${({ $size }) => EMPTY_STATE_SIZE_MAPPING[$size].padding};
    text-align: center;
`;

export const StyledEmptyStateIcon = styled.span<StyledEmptyStateIconProps>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: ${({ $size }) => EMPTY_STATE_SIZE_MAPPING[$size].iconBox};
    height: ${({ $size }) => EMPTY_STATE_SIZE_MAPPING[$size].iconBox};
    border-radius: 50%;
    background: ${({ $variant }) =>
        $variant === 'error'
            ? 'var(--bg-subtle-error-default, #ffe5e7)'
            : 'var(--bg-subtle-tertiary-default, #edeff3)'};
    color: ${({ $variant }) =>
        $variant === 'error'
            ? 'var(--text-emphasis-error-default, #d22d3a)'
            : 'var(--text-emphasis-secondary-default, #5b6271)'};
`;

export const StyledEmptyStateText = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4px, 4px);
    max-width: 400px;
    overflow-wrap: anywhere;
`;
