import { css, styled } from 'styled-components';

export const StyledPromptInput = styled.div<{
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
    border: 1px solid var(--border-moderate-primary-default, #c9cfd9);
    border-radius: var(--corner-radius-16px, 16px);
    background: var(--bg-subtle-primary-default, #ffffff);
    font-family: var(--font-family, 'Mona Sans', sans-serif);

    ${({ $isInvalid }) =>
        $isInvalid &&
        css`
            border-color: var(--border-emphasis-error-default, #d22d3a);
        `}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            background: var(--bg-subtle-secondary-default, #f6f7f9);
        `}
`;

const textStyles = css`
    grid-area: 1 / 1 / 2 / 2;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    margin: 0;
    padding: var(--spacing-4px, 4px) var(--spacing-8px, 8px);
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
                var(--spacing-8px, 8px)
        );
        overflow: hidden;
        visibility: hidden;
        ${textStyles}
    }
`;

export const StyledFocusFrame = styled.span`
    position: absolute;
    inset: -1px;
    border-radius: var(--corner-radius-16px, 16px);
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
    font-variant-numeric: tabular-nums;
`;
