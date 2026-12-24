import { styled } from 'styled-components';

import {
    comfortableTarget,
    container,
    focusRing,
    media,
    popIn,
} from '../../foundations';

export const StyledFilterBar = styled.div`
    ${container.scope}
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    width: 100%;
    font-family: var(--font-family, 'Mona Sans');
    outline: none;
`;

export const StyledFilterBarControls = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-12px, 12px);
`;

export const StyledFilterBarSearch = styled.div<{ $hasActions: boolean }>`
    --border-moderate-primary-default: var(
        --border-subtle-primary-default,
        #e1e5ea
    );

    flex: 1 1 200px;
    min-width: 0;
    max-width: 320px;

    ${container.whenNarrow('tablet', 'max-width: none;')}
    ${({ $hasActions }) =>
        $hasActions && container.whenNarrow('mobile', 'flex-basis: 100%;')}
`;

export const StyledFilterBarFilters = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-8px, 8px);

    ${container.whenNarrow('tablet', 'order: 1; flex-basis: 100%;')}
`;

export const StyledFilterBarActions = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    margin-left: auto;
`;

export const StyledFilterBarActive = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-6px, 6px) var(--spacing-12px, 12px);
`;

export const StyledFilterBarClear = styled.button`
    ${comfortableTarget}
    margin: 0;
    padding: 0;
    border: none;
    border-radius: var(--corner-radius-4px, 4px);
    background: none;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-family: inherit;
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 24px;
    cursor: pointer;
    outline: none;
    transition: color var(--motion-control-hover, 100ms ease);

    ${media.hover} {
        &:hover {
            color: var(--text-emphasis-primary-default, #16191d);
        }
    }

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledFilterBarChips = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-6px, 6px);
    margin: 0;
    padding: 0;
    list-style: none;

    & > li {
        margin: 0;
        animation: ${popIn} var(--motion-mark-enter, 300ms ease-out);
    }

    ${media.reducedMotion} {
        & > li {
            animation: none;
        }
    }
`;

export const StyledFilterSheet = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-16px, 16px);
    padding: var(--spacing-16px, 16px);
`;

export const StyledFilterSheetActions = styled.div`
    display: grid;
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    gap: var(--spacing-12px, 12px);
`;

export const StyledFilterChipName = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-weight: var(--font-weight-450, 450);
`;
