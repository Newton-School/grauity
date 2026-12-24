import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    media,
    radius,
    raisedSurface,
    SURFACES,
    whenNarrow,
} from '../../foundations';
import { TextDiffDecision } from './types';

const SECONDARY = 'var(--text-emphasis-secondary-default, #5b6271)';

export const StyledTextDiff = styled.div`
    ${raisedSurface}
    box-sizing: border-box;
    overflow: hidden;
    border-radius: ${radius(12)};
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-450, 450);
    line-height: 26px;
`;

export const StyledTextDiffHeader = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-4px, 4px) var(--spacing-12px, 12px);
    padding: var(--spacing-12px, 12px) var(--spacing-16px, 16px);
    border-bottom: 1px solid ${SURFACES.line};
`;

export const StyledTextDiffTitle = styled.div`
    min-width: 0;
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;
    overflow-wrap: anywhere;
`;

export const StyledTextDiffStats = styled.div`
    display: inline-flex;
    gap: var(--spacing-8px, 8px);
    margin-left: auto;
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 18px;
`;

export const StyledTextDiffCount = styled.span<{ $isAdded: boolean }>`
    color: ${({ $isAdded }) =>
        COMPONENT_COLORS[$isAdded ? 'success' : 'error'].text};
`;

export const StyledTextDiffBody = styled.div<{
    $isSplit: boolean;
    $isLine: boolean;
    $maxHeight?: string;
}>`
    max-height: ${({ $maxHeight }) => $maxHeight};
    overflow: auto;
    white-space: pre-wrap;
    overflow-wrap: anywhere;

    ${({ $isLine }) =>
        $isLine
            ? css`
                  padding: var(--spacing-8px, 8px) 0;
                  font-family: var(--font-family-code, 'Fira Code', monospace);
                  font-size: var(--font-size-14px, 14px);
                  line-height: 22px;
              `
            : css`
                  padding: var(--spacing-16px, 16px);
              `}

    ${({ $isSplit }) =>
        $isSplit &&
        css`
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            padding: 0;

            ${whenNarrow('mobile', 'grid-template-columns: minmax(0, 1fr);')}
        `}
`;

export const StyledTextDiffColumn = styled.div<{ $isLine: boolean }>`
    min-width: 0;
    padding: ${({ $isLine }) =>
        $isLine
            ? 'var(--spacing-12px, 12px) 0'
            : 'var(--spacing-12px, 12px) var(--spacing-16px, 16px) var(--spacing-16px, 16px)'};

    & + & {
        border-left: 1px solid ${SURFACES.line};
    }

    ${whenNarrow(
        'mobile',
        `& + & {
            border-left: 0;
            border-top: 1px solid ${SURFACES.line};
        }`
    )}
`;

export const StyledTextDiffColumnLabel = styled.div<{ $isLine: boolean }>`
    margin-bottom: var(--spacing-4px, 4px);
    padding: ${({ $isLine }) => ($isLine ? '0 var(--spacing-16px, 16px)' : 0)};
    color: ${SECONDARY};
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 18px;
`;

export const StyledTextDiffChange = styled.span`
    box-decoration-break: clone;
`;

const markStyles = css`
    padding: 2px 3px;
    border-radius: ${radius(4)};
    box-decoration-break: clone;
    transition: background-color var(--motion-control-press, 150ms ease-out);
`;

export const StyledTextDiffRemoved = styled.del`
    ${markStyles}
    background: ${COMPONENT_COLORS.error.subtle};
    background: ${COMPONENT_COLORS.error.wash};
    color: ${COMPONENT_COLORS.error.strongText};
    text-decoration-thickness: 1px;
    text-decoration-color: color-mix(in srgb, currentColor 60%, transparent);
`;

export const StyledTextDiffAdded = styled.ins`
    ${markStyles}
    background: ${COMPONENT_COLORS.success.subtle};
    background: ${COMPONENT_COLORS.success.wash};
    color: ${COMPONENT_COLORS.success.strongText};
    text-decoration: none;

    ${StyledTextDiffRemoved} + & {
        margin-left: 2px;
    }

    ${media.forcedColors} {
        text-decoration: underline;
    }
`;

const settleInto = (color: ComponentColor) => keyframes`
    from {
        background: ${COMPONENT_COLORS[color].subtle};
        color: ${COMPONENT_COLORS[color].text};
    }
`;

const SETTLED = {
    accepted: settleInto('success'),
    rejected: settleInto('neutral'),
};

export const StyledTextDiffSettled = styled.span<{
    $decision: TextDiffDecision;
}>`
    animation: ${({ $decision }) => SETTLED[$decision]}
        var(--motion-highlight, 600ms ease-out);
    border-radius: ${radius(4)};
    box-shadow: 0 1px 0 0 ${SURFACES.line};
    color: inherit;
`;

export const StyledTextDiffLines = styled.div`
    position: relative;

    &[data-decision='accepted'] {
        animation: ${SETTLED.accepted} var(--motion-highlight, 600ms ease-out);
    }

    &[data-decision='rejected'] {
        animation: ${SETTLED.rejected} var(--motion-highlight, 600ms ease-out);
    }
`;

export const StyledTextDiffLine = styled.div<{
    $type: 'same' | 'removed' | 'added';
}>`
    display: flex;
    gap: var(--spacing-8px, 8px);
    padding: 0 var(--spacing-16px, 16px);

    ${({ $type }) =>
        $type !== 'same' &&
        css`
            background: ${COMPONENT_COLORS[
        $type === 'added' ? 'success' : 'error'
    ].subtle};
            background: ${COMPONENT_COLORS[
        $type === 'added' ? 'success' : 'error'
    ].wash};
        `}
`;

export const StyledTextDiffLineMark = styled.span<{
    $type: 'same' | 'removed' | 'added';
}>`
    flex: none;
    width: 1ch;
    color: ${({ $type }) => {
        if ($type === 'same') {
            return 'transparent';
        }
        return COMPONENT_COLORS[$type === 'added' ? 'success' : 'error']
            .strongText;
    }};
    user-select: none;
`;

export const StyledTextDiffLineText = styled.span`
    flex: 1;
    min-width: 0;
`;

export const StyledTextDiffChangeActions = styled.span<{
    $isFloating: boolean;
}>`
    display: inline-flex;
    gap: 1px;
    margin: 0 var(--spacing-4px, 4px);
    padding: 1px;
    border-radius: ${radius(8)};
    background: ${SURFACES.overlay};
    box-shadow: 0 0 0 1px ${SURFACES.line},
        var(--elevation-control, 0 1px 2px rgba(22, 25, 29, 0.14));
    vertical-align: middle;
    user-select: none;

    ${({ $isFloating }) =>
        $isFloating &&
        css`
            position: absolute;
            top: 4px;
            right: var(--spacing-12px, 12px);
            margin: 0;
        `}
`;

export const StyledTextDiffAction = styled.button<{
    $color: 'success' | 'error' | 'neutral';
}>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 24px;
    height: 20px;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: ${radius(6)};
    outline: none;
    background: transparent;
    color: ${({ $color }) => COMPONENT_COLORS[$color].text};
    cursor: pointer;
    transition: background-color var(--motion-control-hover, 100ms ease);

    &::after {
        content: '';
        position: absolute;
        inset: -2px 0;
    }

    ${media.hover} {
        &:hover:not(:disabled) {
            background: ${({ $color }) => COMPONENT_COLORS[$color].subtle};
        }
    }

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }

    &:disabled {
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        cursor: not-allowed;
    }
`;

export const StyledTextDiffFooter = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-8px, 8px) var(--spacing-12px, 12px);
    padding: var(--spacing-12px, 12px) var(--spacing-16px, 16px);
    border-top: 1px solid ${SURFACES.line};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;

export const StyledTextDiffProgress = styled.span`
    color: ${SECONDARY};
    font-weight: var(--font-weight-500, 500);
`;

export const StyledTextDiffActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
    margin-left: auto;
`;
