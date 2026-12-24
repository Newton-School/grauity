import { css, styled } from 'styled-components';

import { media, pulse } from '../../foundations';
import { SkeletonAnimation } from './types';

export const StyledSkeleton = styled.div<{ $animation: SkeletonAnimation }>`
    position: relative;
    width: 100%;

    ${({ $animation }) =>
        $animation !== 'shimmer' &&
        css`
            & *::after {
                content: none;
            }
        `}

    ${({ $animation }) =>
        $animation === 'pulse' &&
        css`
            animation: ${pulse} var(--motion-pulse, 1600ms ease-in-out) infinite;

            ${media.reducedMotion} {
                animation: none;
            }
        `}
`;

export const StyledSkeletonText = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-10px, 10px);
`;

export const StyledSkeletonCardHeader = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-12px, 12px);
    margin-bottom: var(--spacing-16px, 16px);

    & > :last-child {
        flex: 1;
    }
`;

export const StyledSkeletonRow = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-16px, 16px);
    padding: var(--spacing-16px, 16px);
    border-bottom: 1px solid var(--border-subtle-primary-default, #e1e5ea);

    & > * {
        flex: 1;
    }
`;
