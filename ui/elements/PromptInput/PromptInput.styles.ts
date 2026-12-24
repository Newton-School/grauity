import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ELEVATIONS,
    fadeIn,
    media,
    pulse,
    radius,
    SURFACES,
} from '../../foundations';

export const StyledPromptInput = styled.div`
    width: 100%;
    font-family: var(--font-family, 'Mona Sans', sans-serif);
`;

export const StyledPromptInputBox = styled.div<{
    $isInvalid: boolean;
    $isDisabled: boolean;
}>`
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    box-sizing: border-box;
    width: 100%;
    padding: var(--spacing-8px, 8px);
    border: 1px solid ${SURFACES.line};
    border-radius: ${radius(16)};
    background: ${SURFACES.raised};
    backdrop-filter: var(--backdrop-filter, none);
    box-shadow: ${ELEVATIONS.lift};

    ${({ $isInvalid }) =>
        $isInvalid &&
        css`
            border-color: var(--border-emphasis-error-default, #d22d3a);
        `}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            background: var(--bg-subtle-secondary-default, #f6f7f9);
            box-shadow: none;
        `}
`;

const travel = keyframes`
    to { offset-distance: 100%; }
`;

export const StyledStreamingLight = styled.span`
    position: absolute;
    inset: -1px;
    overflow: hidden;
    padding: 2px;
    border-radius: ${radius(16)};
    mask: linear-gradient(#000 0 0) content-box exclude,
        linear-gradient(#000 0 0);
    animation: ${fadeIn} var(--motion-duration-300ms, 300ms) linear;
    pointer-events: none;

    &::before,
    &::after {
        content: '';
        position: absolute;
        width: 200px;
        height: 200px;
        background: radial-gradient(
            closest-side,
            ${COMPONENT_COLORS.brand.solid} 24%,
            transparent
        );
        offset-path: border-box;
        animation: ${travel} var(--motion-duration-3200ms, 3200ms) linear
            infinite;
    }

    &::after {
        background: radial-gradient(
            closest-side,
            ${COMPONENT_COLORS.purple.solid} 24%,
            transparent
        );
        animation-delay: -400ms;
    }

    @supports not (offset-path: border-box) {
        background: ${COMPONENT_COLORS.brand.solid};
        animation: ${pulse} var(--motion-breathe, 3200ms ease-in-out) infinite;

        &::before,
        &::after {
            display: none;
        }
    }

    ${media.reducedMotion} {
        background: ${COMPONENT_COLORS.brand.solid};
        animation: ${pulse} var(--motion-breathe, 3200ms ease-in-out) infinite;

        &::before,
        &::after {
            display: none;
        }
    }
`;

const textStyles = css`
    grid-area: 1 / 1 / 2 / 2;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    margin: 0;
    padding: var(--spacing-6px, 6px) var(--spacing-10px, 10px);
    border: none;
    font-family: inherit;
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-24px, 24px);
    letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    white-space: pre-wrap;
    overflow-wrap: break-word;
`;

export const StyledTextWrapper = styled.div<{ $maxRows: number }>`
    display: grid;

    &::after {
        content: attr(data-value) ' ';
        max-height: calc(
            ${({ $maxRows }) => $maxRows} * var(--line-height-24px, 24px) +
                var(--spacing-12px, 12px)
        );
        overflow: hidden;
        visibility: hidden;
        ${textStyles}
    }
`;

export const StyledFocusFrame = styled.span`
    position: absolute;
    inset: -1px;
    border-radius: ${radius(16)};
    pointer-events: none;
`;

export const StyledTextArea = styled.textarea<{ $isInvalid: boolean }>`
    ${textStyles}
    height: 100%;
    resize: none;
    overflow-y: auto;
    outline: none;
    background: transparent;
    color: var(--text-emphasis-primary-default, #16191d);

    &:focus-visible + ${StyledFocusFrame} {
        border: 1px solid var(--border-emphasis-brand-default, #0673f9);
        outline: 2px solid var(--border-subtle-brand-default, #61a8ff);
    }

    ${({ $isInvalid }) =>
        $isInvalid &&
        css`
            &:focus-visible + ${StyledFocusFrame} {
                border-color: var(--border-emphasis-error-default, #d22d3a);
                outline-color: var(--border-subtle-error-default, #fbbbbf);
            }
        `}

    &::placeholder {
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        opacity: 1;
    }

    &:disabled {
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        cursor: not-allowed;
    }
`;

export const StyledAttachments = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
    padding: var(--spacing-4px, 4px) var(--spacing-4px, 4px) 0;

    &:empty {
        display: none;
    }
`;

export const StyledFooter = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-8px, 8px);
`;

export const StyledTools = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--spacing-4px, 4px);
    min-width: 0;
`;

export const StyledSubmit = styled.div`
    display: flex;
    align-items: center;
    flex: 0 0 auto;
    gap: var(--spacing-8px, 8px);
    margin-left: auto;
`;

export const StyledCounter = styled.span<{ $isInvalid: boolean }>`
    color: ${({ $isInvalid }) =>
        $isInvalid
            ? 'var(--text-emphasis-error-default, #d22d3a)'
            : 'var(--text-emphasis-secondary-default, #5b6271)'};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-18px, 18px);
`;

export const StyledHelper = styled.div`
    margin-top: var(--spacing-8px, 8px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: 18px;
    text-align: center;
`;
