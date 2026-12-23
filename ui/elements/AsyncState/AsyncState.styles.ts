import { styled } from 'styled-components';

import { StyledAsyncStateProps } from './types';

export const StyledAsyncState = styled.div<StyledAsyncStateProps>`
    position: relative;
    outline: none;
    opacity: ${({ $isRefreshing }) => ($isRefreshing ? 0.6 : 1)};
    transition: opacity var(--motion-control-hover, 100ms ease);
`;

export const StyledAsyncStateSpinner = styled.div`
    display: flex;
    justify-content: center;
    padding: var(--spacing-40px, 40px) var(--spacing-16px, 16px);
`;
