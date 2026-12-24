import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    fadeInUp,
    focusRing,
    media,
    radius,
    raisedSurface,
    spin,
    SURFACES,
    whenNarrow,
} from '../../foundations';
import { StatusListStatus } from './types';

const SECONDARY = 'var(--text-emphasis-secondary-default, #5b6271)';

export const StyledStatusList = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: var(--line-height-20px, 20px);
`;

export const StyledStatusHeader = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-4px, 4px) var(--spacing-12px, 12px);
    min-height: 24px;
`;

export const StyledStatusTitle = styled.div`
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-550, 550);
    line-height: 24px;
`;

export const StyledStatusSummary = styled.div`
    margin-left: auto;
    color: ${SECONDARY};
`;

export const StyledSummaryBar = styled.div`
    display: flex;
    gap: 3px;
    height: 6px;
`;

export const StyledSummarySegment = styled.span<{
    $color: ComponentColor;
    $status: StatusListStatus;
}>`
    flex: 1 1 0;
    min-width: 6px;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${({ $color, $status }) =>
        $status === 'pending' || $status === 'locked'
            ? SURFACES.track
            : COMPONENT_COLORS[$color].solid};
    transition: flex-grow var(--motion-progress, 400ms ease);

    ${media.forcedColors} {
        forced-color-adjust: none;
    }

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledStatusRows = styled.ul`
    ${raisedSurface}
    isolation: isolate;
    margin: 0;
    padding: 0;
    overflow: hidden;
    border-radius: ${radius(12)};
    list-style: none;
`;

const scan = keyframes`
    from { transform: translateX(-100%); }
    to { transform: translateX(100%); }
`;

export const StyledStatusRow = styled.li`
    position: relative;
    margin: 0;
    overflow: hidden;

    &[data-status='running']::after {
        content: '';
        position: absolute;
        inset: auto 0 0;
        height: 2px;
        background: linear-gradient(
            90deg,
            transparent 20%,
            ${COMPONENT_COLORS.brand.solid},
            transparent 80%
        );
        animation: ${scan} var(--motion-shimmer, 1600ms ease-in-out) infinite;
        pointer-events: none;
    }

    ${media.reducedMotion} {
        &[data-status='running']::after {
            display: none;
        }
    }

    & + & {
        border-top: 1px solid ${SURFACES.line};
    }
`;

export const StyledStatusRowHeader = styled.div<{ $isInteractive?: boolean }>`
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;
    width: 100%;
    min-height: calc(var(--spacing-32px, 32px) + 20px);
    padding: var(--spacing-10px, 10px) var(--spacing-16px, 16px);

    ${({ $isInteractive }) =>
        $isInteractive &&
        css`
            transition: background-color var(--motion-listitem-hover, 50ms ease);

            ${media.hover} {
                &:hover {
                    background: ${SURFACES.sunken};
                }
            }
        `}
`;

export const StyledStatusToggle = styled.button`
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    outline: none;

    &:focus-visible {
        ${focusRing}
        outline-offset: -3px;
        border-radius: var(--corner-radius-12px, 12px);
    }
`;

export const StyledStatusMark = styled.span<{
    $color: ComponentColor;
    $status: StatusListStatus;
}>`
    position: relative;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: ${({ $color }) => COMPONENT_COLORS[$color].subtle};
    color: ${({ $color }) => COMPONENT_COLORS[$color].text};

    ${({ $status, $color }) =>
        $status === 'running' &&
        css`
            background: none;

            &::before {
                content: '';
                position: absolute;
                inset: 2px;
                border: 2px solid
                    color-mix(
                        in srgb,
                        ${COMPONENT_COLORS[$color].solid} 22%,
                        transparent
                    );
                border-top-color: ${COMPONENT_COLORS[$color].solid};
                border-radius: 50%;
                animation: ${spin} var(--motion-spin, 800ms linear) infinite;
            }

            ${media.reducedMotion} {
                &::before {
                    animation-duration: var(--motion-duration-3200ms, 3200ms);
                }
            }
        `}
`;

export const StyledStatusText = styled.span`
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledStatusItemTitle = styled.span`
    font-weight: var(--font-weight-550, 550);
`;

export const StyledStatusDescription = styled.span`
    text-wrap: pretty;
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;

export const StyledStatusMeta = styled.span`
    display: inline-flex;
    flex: none;
    gap: var(--spacing-12px, 12px);
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;

    ${whenNarrow('mobile', 'display: none;')}
`;

export const StyledStatusSuffix = styled.span`
    position: relative;
    z-index: 2;
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    pointer-events: none;

    :where(a, button, input, label, select, summary, textarea, [tabindex]) {
        pointer-events: auto;
    }
`;

export const StyledStatusExpand = styled.span<{ $isOpen: boolean }>`
    display: inline-flex;
    flex: none;
    margin-right: -4px;
    color: ${SECONDARY};
    transform: rotate(${({ $isOpen }) => ($isOpen ? '180deg' : '0deg')});
    transition: transform var(--motion-disclosure-enter, 200ms ease);

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledStatusExpandSpace = styled.span`
    flex: none;
    width: 16px;
    margin-right: -4px;
`;

export const StyledStatusPanel = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    padding: var(--spacing-2px, 2px) var(--spacing-16px, 16px)
        var(--spacing-16px, 16px) 52px;
    animation: ${fadeInUp} var(--motion-disclosure-enter, 200ms ease);

    ${whenNarrow('mobile', 'padding-left: var(--spacing-16px, 16px);')}
`;

export const StyledStatusDetails = styled.dl`
    display: grid;
    gap: var(--spacing-12px, 12px);
    margin: 0;
`;

export const StyledStatusDetail = styled.div`
    min-width: 0;
`;

export const StyledStatusDetailLabel = styled.dt`
    margin: 0 0 var(--spacing-4px, 4px);
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;

export const StyledStatusDetailValue = styled.dd<{ $color?: ComponentColor }>`
    margin: 0;
    color: ${({ $color }) =>
        $color ? COMPONENT_COLORS[$color].text : 'inherit'};
    overflow-wrap: anywhere;
`;

export const StyledStatusCode = styled.pre<{ $color?: ComponentColor }>`
    max-height: 240px;
    margin: 0;
    padding: var(--spacing-10px, 10px) var(--spacing-12px, 12px);
    overflow: auto;
    border-radius: var(--corner-radius-8px, 8px);
    background: ${SURFACES.sunken};
    ${({ $color }) =>
        $color &&
        css`
            background: ${COMPONENT_COLORS[$color].subtle};
            background: ${COMPONENT_COLORS[$color].wash};
        `}
    color: ${({ $color }) =>
        $color
            ? COMPONENT_COLORS[$color].strongText
            : 'var(--text-emphasis-primary-default, #16191d)'};
    font-family: var(--font-family-code, 'Fira Code', monospace);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-400, 400);
    line-height: 22px;
    white-space: pre-wrap;
    outline: none;

    &:focus-visible {
        ${focusRing}
        outline-offset: -3px;
    }
`;

export const StyledStatusEmptyDetail = styled.span`
    color: ${SECONDARY};
`;

export const StyledStatusEmpty = styled.div`
    padding: var(--spacing-32px, 32px) var(--spacing-16px, 16px);
    border-radius: ${radius(12)};
    background: ${SURFACES.sunken};
    box-shadow: inset 0 0 0 1px ${SURFACES.line};
    color: ${SECONDARY};
    text-align: center;
`;
