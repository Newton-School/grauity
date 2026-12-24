import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    media,
    SURFACES,
} from '../../foundations';

export const StyledPasswordField = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-10px, 10px);
    width: 100%;
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledPasswordStrength = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-12px, 12px);
`;

export const StyledPasswordMeter = styled.div`
    display: flex;
    flex: 1;
    gap: var(--spacing-4px, 4px);
`;

export const StyledPasswordSegment = styled.span<{
    $isFilled: boolean;
    $color: ComponentColor;
    $index: number;
}>`
    position: relative;
    flex: 1;
    height: 4px;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${SURFACES.track};
    overflow: hidden;

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: ${({ $color }) => COMPONENT_COLORS[$color].solid};
        transform: scaleX(${({ $isFilled }) => ($isFilled ? 1 : 0)});
        transform-origin: left;
        transition: transform var(--motion-disclosure-enter, 200ms ease)
                ${({ $index }) => $index * 40}ms,
            background-color var(--motion-disclosure-enter, 200ms ease);
    }

    ${media.reducedMotion} {
        &::after {
            transition: none;
        }
    }
`;

export const StyledPasswordStrengthLabel = styled.span<{
    $color: ComponentColor;
}>`
    min-width: 48px;
    color: ${({ $color }) => COMPONENT_COLORS[$color].text};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 16px;
    text-align: right;
`;

export const StyledPasswordRequirements = styled.ul`
    display: grid;
    gap: var(--spacing-6px, 6px);
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledPasswordRequirement = styled.li<{ $isMet: boolean }>`
    display: flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    color: ${({ $isMet }) =>
        $isMet
            ? 'var(--text-emphasis-primary-default, #16191d)'
            : 'var(--text-emphasis-secondary-default, #5b6271)'};
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: 20px;
    transition: color var(--motion-control-hover, 100ms ease);
`;

export const StyledPasswordRequirementMark = styled.span<{ $isMet: boolean }>`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: ${SURFACES.track};
    color: transparent;
    transition: background-color var(--motion-control-press, 150ms ease-out);

    ${({ $isMet }) =>
        $isMet &&
        css`
            background: ${COMPONENT_COLORS.success.solid};
            color: var(--text-emphasis-white-default, #ffffff);
        `}
`;
