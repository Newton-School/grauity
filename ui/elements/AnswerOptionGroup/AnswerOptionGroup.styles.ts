import { css, styled } from 'styled-components';

import { media } from '../../foundations';
import { OPTION_COLORS } from './constants';
import { AnswerOptionState } from './types';

export const StyledAnswerOptionGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
`;

export const StyledGroupLabel = styled.div`
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-550, 550);
    line-height: var(--line-height-26px, 26px);
`;

export const StyledOption = styled.div<{
    $state: AnswerOptionState;
    $isInteractive: boolean;
    $isDisabled: boolean;
}>`
    position: relative;
    display: flex;
    align-items: flex-start;
    flex-wrap: wrap;
    border: 1px ${({ $state }) => ($state === 'missed' ? 'dashed' : 'solid')}
        ${({ $state }) => OPTION_COLORS[$state].border};
    border-radius: var(--corner-radius-12px, 12px);
    background: ${({ $state }) => OPTION_COLORS[$state].background};
    color: ${({ $state }) => OPTION_COLORS[$state].text};
    transition: background-color var(--motion-control-hover, 100ms ease);

    ${({ $isInteractive, $state }) =>
        $isInteractive &&
        $state === 'idle' &&
        css`
            ${media.hover} {
                &:hover {
                    background: var(--bg-subtle-primary-hover, #f6f7f9);
                }
            }
        `}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            background: var(--bg-subtle-secondary-default, #f6f7f9);
            color: var(--text-emphasis-primary-disabled, #8c95a6);
        `}
`;

export const StyledOptionLabel = styled.label<{ $isInteractive: boolean }>`
    display: flex;
    align-items: flex-start;
    flex: 1 1 200px;
    gap: var(--spacing-12px, 12px);
    min-width: 0;
    padding: var(--spacing-12px, 12px);
    cursor: ${({ $isInteractive }) => ($isInteractive ? 'pointer' : 'default')};
`;

export const StyledFocusRing = styled.span`
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
`;

export const StyledOptionInput = styled.input`
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    opacity: 0;

    &:focus-visible + ${StyledFocusRing} {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledLetter = styled.span<{
    $state: AnswerOptionState;
    $isMultiple: boolean;
}>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    min-width: 28px;
    height: 28px;
    border-radius: ${({ $isMultiple }) =>
        $isMultiple
            ? 'var(--corner-radius-8px, 8px)'
            : 'var(--corner-radius-full, 9999px)'};
    background: ${({ $state }) => OPTION_COLORS[$state].letterBackground};
    color: ${({ $state }) => OPTION_COLORS[$state].letterText};
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: 1;
`;

export const StyledMark = styled.span<{
    $isMultiple: boolean;
    $isSelected: boolean;
}>`
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    box-sizing: border-box;
    width: 20px;
    height: 20px;
    margin: var(--spacing-4px, 4px) 0;
    border: 1.5px solid var(--border-moderate-primary-default, #c9cfd9);
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--bg-subtle-primary-default, #ffffff);

    ${({ $isSelected }) =>
        $isSelected &&
        css`
            border-color: var(--border-emphasis-brand-default, #0673f9);
        `}

    ${({ $isMultiple }) =>
        $isMultiple &&
        css`
            border-radius: 5px;
        `}

    ${({ $isMultiple, $isSelected }) =>
        $isMultiple &&
        $isSelected &&
        css`
            background: var(--bg-emphasis-brand-default, #0673f9);
        `}
`;

export const StyledRadioDot = styled.span`
    width: 12px;
    height: 12px;
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--bg-emphasis-brand-default, #0673f9);
`;

export const StyledOptionContent = styled.div`
    flex: 1 1 auto;
    min-width: 0;
    padding-top: var(--spacing-2px, 2px);
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-24px, 24px);
    overflow-wrap: anywhere;

    pre {
        margin: 0;
        overflow-x: auto;
    }

    img {
        display: block;
        max-width: 100%;
        height: auto;
    }
`;

export const StyledResult = styled.div`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    min-height: 28px;
    padding: var(--spacing-12px, 12px);
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: var(--line-height-20px, 20px);
`;

export const StyledExplanation = styled.div`
    padding: var(--spacing-12px, 12px) var(--spacing-16px, 16px);
    border-radius: var(--corner-radius-12px, 12px);
    background: var(--bg-subtle-secondary-default, #f6f7f9);
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-22px, 22px);
`;

export const StyledExplanationTitle = styled.div`
    margin-bottom: var(--spacing-4px, 4px);
    font-weight: var(--font-weight-550, 550);
`;
