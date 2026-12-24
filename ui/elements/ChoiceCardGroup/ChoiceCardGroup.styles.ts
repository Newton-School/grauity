import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    focusRing,
    IconAlign,
    iconLayout,
    liftOnHover,
    media,
    pointerLight,
    raisedSurface,
    settle,
    SURFACES,
    whenNarrow,
} from '../../foundations';
import { ChoiceCardLayout, ChoiceCardStatus } from './types';

export const StyledChoiceCardGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-10px, 10px);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledChoiceCardGrid = styled.div<{ $columns: number }>`
    display: grid;
    grid-template-columns: repeat(
        ${({ $columns }) => $columns},
        minmax(0, 1fr)
    );
    gap: var(--spacing-12px, 12px);

    ${({ $columns }) =>
        whenNarrow(
            'tablet',
            `grid-template-columns: repeat(${Math.min(
                $columns,
                2
            )}, minmax(0, 1fr));`
        )}

    ${whenNarrow('mobile', 'grid-template-columns: minmax(0, 1fr);')}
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
        ${focusRing}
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
    width: 20px;
    height: 20px;
    border: 1.5px solid var(--border-moderate-primary-default, #c9cfd9);
    border-radius: ${({ $isMultiple }) =>
        $isMultiple ? 'var(--corner-radius-4px, 4px)' : '50%'};
    background: ${SURFACES.raised};
    color: var(--text-emphasis-white-default, #ffffff);

    ${({ $isDisabled }) => $isDisabled && 'opacity: 0.5;'}

    ${({ $isSelected }) =>
        $isSelected &&
        css`
            border-color: transparent;
            background: var(--bg-emphasis-brand-default, #0673f9);

            & > * {
                animation: ${settle} var(--motion-mark-enter, 300ms ease-out);

                ${media.reducedMotion} {
                    animation: none;
                }
            }
        `}
`;

export const StyledChoiceCardDot = styled.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
`;

export const StyledChoiceCardKey = styled.span<{
    $isSelected: boolean;
    $isMultiple: boolean;
}>`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: ${({ $isMultiple }) =>
        $isMultiple ? 'var(--corner-radius-8px, 8px)' : '50%'};
    background: ${SURFACES.raised};
    box-shadow: inset 0 0 0 1px ${SURFACES.line};
    color: inherit;
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: 1;
    transition: background-color var(--motion-control-press, 150ms ease-out);

    ${({ $isSelected }) =>
        $isSelected &&
        css`
            background: var(--bg-emphasis-brand-default, #0673f9);
            box-shadow: none;
            color: var(--text-emphasis-white-default, #ffffff);
        `}
`;

export const StyledChoiceCardStatus = styled.span<{
    $status: ChoiceCardStatus;
}>`
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    color: ${({ $status }) => COMPONENT_COLORS[$status].strongText};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;
`;

export const StyledChoiceCardContent = styled.span`
    position: relative;
    z-index: 2;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--spacing-2px, 2px);
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledChoiceCardHeader = styled.span`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-4px, 4px) var(--spacing-8px, 8px);
`;

export const StyledChoiceCardExtra = styled.span`
    margin-top: var(--spacing-8px, 8px);
`;

export const StyledChoiceCard = styled.label<{
    $isSelected: boolean;
    $isDisabled: boolean;
    $isReadOnly: boolean;
    $iconAlign: IconAlign;
    $layout: ChoiceCardLayout;
    $status?: ChoiceCardStatus;
}>`
    ${raisedSurface}
    position: relative;
    isolation: isolate;
    ${({ $layout, $iconAlign }) =>
        iconLayout($layout === 'vertical' ? 'top' : 'left', $iconAlign)}
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;
    margin: 0;
    padding: var(--spacing-16px, 16px);
    border-radius: var(--corner-radius-12px, 12px);
    color: var(--text-emphasis-primary-default, #16191d);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    ${({ $layout }) =>
        $layout === 'vertical' &&
        css`
            ${StyledChoiceCardMark} {
                position: absolute;
                top: var(--spacing-16px, 16px);
                right: var(--spacing-16px, 16px);
            }
        `}

    ${({ $isDisabled, $isReadOnly }) =>
        !$isDisabled &&
        !$isReadOnly &&
        css`
            ${liftOnHover}
            ${pointerLight}
        `}

    ${({ $isSelected }) =>
        $isSelected &&
        css`
            background: ${COMPONENT_COLORS.brand.subtle};
            background: ${COMPONENT_COLORS.brand.wash};
        `}

    ${({ $status }) =>
        $status &&
        css`
            background: ${COMPONENT_COLORS[$status].subtle};
            background: ${COMPONENT_COLORS[$status].wash};
        `}

    ${({ $isReadOnly }) => $isReadOnly && 'cursor: default;'}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            box-shadow: none;
            color: var(--text-emphasis-primary-disabled, #8c95a6);
            cursor: not-allowed;
        `}
`;
