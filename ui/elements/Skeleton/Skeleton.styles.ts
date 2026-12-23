import { styled } from 'styled-components';

export const StyledSkeleton = styled.div`
    position: relative;
    width: 100%;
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
