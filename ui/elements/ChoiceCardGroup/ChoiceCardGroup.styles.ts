import { css, styled } from 'styled-components';

import { media } from '../../foundations';

export const StyledChoiceCardGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledChoiceCardGrid = styled.div<{ $columns: number }>`
    display: grid;
    grid-template-columns: repeat(
        ${({ $columns }) => $columns},
        minmax(0, 1fr)
    );
    gap: var(--spacing-12px, 12px);

    ${media.upTo('tablet')} {
        grid-template-columns: repeat(
            ${({ $columns }) => Math.min($columns, 2)},
            minmax(0, 1fr)
        );
    }

    ${media.upTo('mobile')} {
        grid-template-columns: minmax(0, 1fr);
    }
`;

export const StyledChoiceCardInput = styled.input`
    appearance: none;
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    margin: 0;
    border: 0;
    border-radius: inherit;
    background: transparent;
    cursor: inherit;
    outline: none;

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledChoiceCardMark = styled.span<{
    $isMultiple: boolean;
    $isSelected: boolean;
    $isDisabled: boolean;
}>`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 16px;
    height: 16px;
    margin-top: 3px;
    border: 1.4px solid var(--border-moderate-primary-default, #c9cfd9);
    border-radius: ${({ $isMultiple }) => ($isMultiple ? '4px' : '50%')};
    background: var(--bg-subtle-primary-default, #ffffff);
    color: var(--text-emphasis-white-default, #ffffff);

    ${({ $isDisabled }) => $isDisabled && 'opacity: 0.5;'}

    ${({ $isMultiple, $isSelected }) =>
        $isSelected &&
        css`
            border-color: var(--border-emphasis-brand-default, #0673f9);

            ${$isMultiple
        ? css`
                      background: var(--bg-emphasis-brand-default, #0673f9);
                  `
        : css`
                      &::after {
                          content: '';
                          width: 10px;
                          height: 10px;
                          border-radius: 50%;
                          background: var(--bg-emphasis-brand-default, #0673f9);
                      }
                  `}
        `}
`;

export const StyledChoiceCardContent = styled.span`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--spacing-4px, 4px);
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledChoiceCardHeader = styled.span`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-4px, 4px) var(--spacing-8px, 8px);
`;

export const StyledChoiceCard = styled.label<{
    $isSelected: boolean;
    $isDisabled: boolean;
}>`
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;
    margin: 0;
    padding: var(--spacing-16px, 16px);
    border: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    border-radius: var(--corner-radius-8px, 8px);
    background: var(--bg-subtle-primary-default, #ffffff);
    color: var(--text-emphasis-primary-default, #16191d);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: background var(--motion-control-hover, 100ms ease);

    ${({ $isSelected, $isDisabled }) => {
        if ($isSelected) {
            return css`
                background: var(--bg-subtle-brand-default, #e5f1ff);
            `;
        }
        return (
            !$isDisabled &&
            css`
                &:hover {
                    background: var(--bg-subtle-primary-hover, #f6f7f9);
                }
            `
        );
    }}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            color: var(--text-emphasis-primary-disabled, #8c95a6);
            cursor: not-allowed;
        `}
`;
