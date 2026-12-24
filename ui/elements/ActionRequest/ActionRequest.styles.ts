import { css, styled } from 'styled-components';

import {
    comfortableTarget,
    COMPONENT_COLORS,
    ComponentColor,
    fadeInUp,
    focusRing,
    IconAlign,
    iconLayout,
    IconPosition,
    media,
    radius,
    raisedSurface,
    settle,
    SURFACES,
    whenNarrow,
} from '../../foundations';

const SECONDARY = 'var(--text-emphasis-secondary-default, #5b6271)';

export const StyledActionRequest = styled.div<{ $isPending: boolean }>`
    ${raisedSurface}
    box-sizing: border-box;
    width: 100%;
    overflow: hidden;
    border-radius: var(--corner-radius-12px, 12px);
    outline: none;
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: 20px;
    transition: box-shadow var(--motion-control-press, 150ms ease-out);

    ${({ $isPending }) =>
        $isPending &&
        css`
            box-shadow: var(
                --elevation-lift,
                0 12px 24px -8px rgba(22, 25, 29, 0.16)
            );
        `}

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledActionRequestMain = styled.div<{
    $isCompact: boolean;
    $iconPosition: IconPosition;
    $iconAlign: IconAlign;
}>`
    ${({ $iconPosition, $iconAlign }) => iconLayout($iconPosition, $iconAlign)}
    gap: var(--spacing-12px, 12px);
    padding: ${({ $isCompact }) =>
        $isCompact
            ? 'var(--spacing-12px, 12px) var(--spacing-12px, 12px)'
            : 'var(--spacing-12px, 12px)'};

    & > button {
        ${comfortableTarget}
    }
`;

export const StyledActionRequestMark = styled.span<{ $color: ComponentColor }>`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: ${({ $color }) => COMPONENT_COLORS[$color].solid};
    color: var(--text-emphasis-white-default, #ffffff);
    animation: ${settle} var(--motion-mark-enter, 300ms ease-out);

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledActionRequestText = styled.div`
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledActionRequestTitle = styled.div`
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-550, 550);
    line-height: 24px;
    text-wrap: pretty;
`;

export const StyledActionRequestDescription = styled.div`
    margin-top: var(--spacing-2px, 2px);
    color: ${SECONDARY};
    text-wrap: pretty;
`;

export const StyledActionRequestStatus = styled.span<{
    $color: ComponentColor;
}>`
    flex: none;
    max-width: 50%;
    color: ${({ $color }) => COMPONENT_COLORS[$color].text};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
    text-align: right;
`;

export const StyledActionRequestContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    padding: 0 var(--spacing-12px, 12px) var(--spacing-12px, 12px);
    animation: ${fadeInUp} var(--motion-disclosure-enter, 200ms ease);

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledActionRequestDetails = styled.dl`
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: var(--spacing-4px, 4px) var(--spacing-12px, 12px);
    border-radius: ${radius(8)};
    background: ${SURFACES.sunken};
`;

export const StyledActionRequestDetail = styled.div`
    display: grid;
    grid-template-columns: minmax(88px, 30%) minmax(0, 1fr);
    gap: var(--spacing-12px, 12px);
    padding: var(--spacing-8px, 8px) 0;

    & + & {
        border-top: 1px solid ${SURFACES.line};
    }

    ${whenNarrow('mobile', 'gap: var(--spacing-8px, 8px);')}
`;

export const StyledActionRequestDetailLabel = styled.dt`
    color: ${SECONDARY};
    font-weight: var(--font-weight-500, 500);
`;

export const StyledActionRequestDetailValue = styled.dd`
    margin: 0;
    overflow-wrap: anywhere;
`;

export const StyledActionRequestFooter = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-12px, 12px);
    padding: var(--spacing-12px, 12px) var(--spacing-12px, 12px);
    border-top: 1px solid ${SURFACES.line};
`;

export const StyledActionRequestRemember = styled.div`
    display: flex;
    align-items: center;
    min-height: 32px;

    button {
        ${comfortableTarget}

        &::after {
            inset: calc(-1 * var(--spacing-6px, 6px));
        }
    }
`;

export const StyledActionRequestActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
    margin-left: auto;
`;
