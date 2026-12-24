import { css, styled } from 'styled-components';

import { focusRing, raisedSurface, SURFACES } from '../../foundations';

const SECONDARY = 'var(--text-emphasis-secondary-default, #5b6271)';

export const StyledAudioPlayer = styled.div<{
    $isRaised: boolean;
    $isSmall: boolean;
}>`
    display: flex;
    align-items: center;
    gap: ${({ $isSmall }) =>
        $isSmall ? 'var(--spacing-12px, 12px)' : 'var(--spacing-16px, 16px)'};
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');
    font-size: var(--font-size-14px, 14px);
    line-height: 20px;

    ${({ $isRaised, $isSmall }) =>
        $isRaised &&
        css`
            ${raisedSurface}
            padding: ${$isSmall
        ? 'var(--spacing-8px, 8px) var(--spacing-12px, 12px) var(--spacing-8px, 8px) var(--spacing-8px, 8px)'
        : 'var(--spacing-16px, 16px)'};
            border-radius: var(--corner-radius-12px, 12px);
        `}
`;

export const StyledPlayerBody = styled.div<{ $isSmall: boolean }>`
    display: flex;
    flex: 1;
    flex-direction: ${({ $isSmall }) => ($isSmall ? 'row' : 'column')};
    align-items: ${({ $isSmall }) => ($isSmall ? 'center' : 'stretch')};
    gap: ${({ $isSmall }) => ($isSmall ? 12 : 8)}px;
    min-width: 0;
`;

export const StyledPlayerHeader = styled.div`
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-8px, 8px);
`;

export const StyledPlayerText = styled.div`
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledPlayerTitle = styled.div`
    font-weight: var(--font-weight-550, 550);
`;

export const StyledPlayerDescription = styled.div`
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;

export const StyledPlayerWave = styled.div`
    flex: 1;
    min-width: 0;
`;

export const StyledPlayerControls = styled.div`
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-4px, 4px);
`;

export const StyledPlayerTime = styled.div<{ $fullWidth: boolean }>`
    flex: ${({ $fullWidth }) => ($fullWidth ? 1 : 'none')};
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    white-space: nowrap;
`;

export const StyledPlayerRate = styled.button`
    min-width: 40px;
    height: 24px;
    padding: 0 var(--spacing-6px, 6px);
    border: none;
    border-radius: var(--corner-radius-4px, 4px);
    background: ${SURFACES.track};
    color: inherit;
    font: inherit;
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    cursor: pointer;
    outline: none;

    &:focus-visible {
        ${focusRing}
    }

    &:disabled {
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        cursor: not-allowed;
    }
`;

export const StyledPlayerError = styled.div`
    color: var(--text-emphasis-error-default, #d22d3a);
`;
