import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    focusRing,
    radius,
    SURFACES,
} from '../../foundations';
import { StyledCodeBlockProps, StyledCodeLineProps } from './types';

const subtleStyles = css`
    --code-block-line: ${SURFACES.line};
    --code-block-muted: var(--text-emphasis-secondary-default, #5b6271);
    --code-block-header: ${SURFACES.raised};

    background: ${SURFACES.sunken};
    color: var(--text-emphasis-primary-default, #16191d);
`;

const invertedStyles = css`
    --code-block-line: rgba(255, 255, 255, 0.1);
    --code-block-muted: var(--neutral-500, #b2b9c7);
    --code-block-header: rgba(255, 255, 255, 0.05);
    --text-emphasis-primary-default: var(--neutral-200, #edeff3);
    --text-emphasis-secondary-default: var(--neutral-500, #b2b9c7);
    --text-emphasis-error-default: var(--error-200, #fa9499);
    --text-emphasis-warning-default: var(--warning-200, #ffb286);
    --text-emphasis-success-default: var(--success-200, #7ee7b8);
    --text-emphasis-brand-default: var(--brand-200, #94c4ff);
    --bg-subtle-primary-hover: rgba(255, 255, 255, 0.1);

    background: var(--neutral-900, #16191d);
    color: var(--neutral-200, #edeff3);
`;

export const StyledCodeBlock = styled.div<StyledCodeBlockProps>`
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border-radius: var(--corner-radius-12px, 12px);
    box-shadow: inset 0 0 0 1px ${SURFACES.line};
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-500, 500);
    line-height: 18px;

    ${({ $variant }) =>
        $variant === 'inverted' ? invertedStyles : subtleStyles}
`;

export const StyledCodeHeader = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    box-sizing: border-box;
    min-height: 44px;
    margin: 1px 1px 0;
    padding: 0 var(--spacing-6px, 6px) 0 var(--spacing-16px, 16px);
    border-bottom: 1px solid var(--code-block-line);
    border-radius: ${radius(11)} ${radius(11)} 0 0;
    background: var(--code-block-header);
`;

export const StyledCodeHeaderIcon = styled.span`
    display: inline-flex;
    flex: none;
    color: var(--code-block-muted);
`;

export const StyledCodeTitle = styled.span`
    min-width: 0;
    overflow: hidden;
    font-weight: var(--font-weight-550, 550);
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledCodeLanguage = styled.span`
    flex: none;
    color: var(--code-block-muted);
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;

export const StyledCodeActions = styled.div`
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    margin-left: auto;
`;

export const StyledFloatingActions = styled(StyledCodeActions)`
    position: absolute;
    top: 6px;
    right: 6px;
    z-index: 1;
`;

export const StyledCodeBody = styled.div<{
    $maxHeight?: string;
    $hasFloatingActions: boolean;
}>`
    max-height: ${({ $maxHeight }) => $maxHeight ?? 'none'};
    padding: 14px 0;
    overflow: auto;
    outline: none;

    ${({ $hasFloatingActions }) =>
        $hasFloatingActions &&
        css`
            margin-right: 44px;
        `}

    &:focus-visible {
        ${focusRing}
        outline-offset: -3px;
        border-radius: var(--corner-radius-12px, 12px);
    }
`;

export const StyledCodeSection = styled.div<{ $color?: ComponentColor }>`
    width: max-content;
    min-width: 100%;
    color: ${({ $color }) =>
        $color ? COMPONENT_COLORS[$color].text : 'inherit'};

    & + & {
        margin-top: var(--spacing-12px, 12px);
        padding-top: var(--spacing-12px, 12px);
        border-top: 1px dashed var(--code-block-line);
    }

    [data-wrapped='true'] > & {
        width: auto;
    }
`;

export const StyledCodeLabel = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-6px, 6px);
    margin-bottom: var(--spacing-4px, 4px);
    padding: 0 var(--spacing-16px, 16px);
    font-weight: var(--font-weight-550, 550);
`;

export const StyledCodePre = styled.pre`
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font-family: var(--font-family-code, 'Fira Code', monospace);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-400, 400);
    line-height: 22px;
    tab-size: 4;
    white-space: pre;

    code {
        font: inherit;
    }

    [data-wrapped='true'] & {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
    }
`;

export const StyledCodeLine = styled.span<StyledCodeLineProps>`
    display: flex;
    padding: 0 var(--spacing-16px, 16px);

    ${({ $isHighlighted }) =>
        $isHighlighted &&
        css`
            background: color-mix(
                in srgb,
                ${COMPONENT_COLORS.brand.solid} 14%,
                transparent
            );
            box-shadow: inset 3px 0 0 ${COMPONENT_COLORS.brand.solid};
        `}
`;

export const StyledCodeLineText = styled.span`
    flex: 1;
    min-width: 0;
`;

export const StyledCodeNumber = styled.span<{ $digits: number }>`
    flex: none;
    width: ${({ $digits }) => `calc(${$digits}ch + 20px)`};
    padding-right: var(--spacing-20px, 20px);
    box-sizing: border-box;
    color: var(--code-block-muted);
    text-align: right;
    user-select: none;
`;

export const StyledCodeCustom = styled.div`
    padding: 0 var(--spacing-16px, 16px);
`;

export const StyledCodeEmpty = styled.div`
    padding: var(--spacing-24px, 24px) var(--spacing-16px, 16px);
    color: var(--code-block-muted);
    text-align: center;
`;

export const StyledCodeFooter = styled.div`
    padding: var(--spacing-10px, 10px) var(--spacing-16px, 16px);
    border-top: 1px solid var(--code-block-line);
    color: var(--code-block-muted);
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;
