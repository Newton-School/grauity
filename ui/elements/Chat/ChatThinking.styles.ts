import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    fadeInUp,
    focusRing,
    media,
    pulse,
    shimmer,
    spin,
    SURFACES,
} from '../../foundations';

export const StyledChatThinking = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-10px, 10px);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: var(--line-height-22px, 22px);
    color: var(--text-emphasis-secondary-default, #5b6271);
`;

const headerStyles = css`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    min-height: var(--spacing-24px, 24px);
`;

export const StyledHeader = styled.div`
    ${headerStyles}
`;

export const StyledHeaderIcon = styled.span`
    display: flex;
    flex: none;
    justify-content: center;
    width: 18px;
`;

export const StyledOrbitLoader = styled.span`
    position: relative;
    flex: none;
    width: 18px;
    height: 18px;
    animation: ${spin} var(--motion-duration-1600ms, 1600ms) linear infinite;

    &::before {
        content: '';
        position: absolute;
        inset: 2px;
        border: 1.5px solid
            color-mix(in srgb, ${COMPONENT_COLORS.brand.solid} 28%, transparent);
        border-radius: 50%;
    }

    &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 50%;
        width: 6px;
        height: 6px;
        margin-left: -3px;
        border-radius: 50%;
        background: ${COMPONENT_COLORS.brand.solid};
    }

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledToggle = styled.button`
    ${headerStyles}
    padding: 0;
    border: none;
    border-radius: var(--corner-radius-4px, 4px);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    outline: none;
    transition: color var(--motion-control-hover, 100ms ease);

    ${media.hover} {
        &:hover {
            color: var(--text-emphasis-primary-default, #16191d);
        }
    }

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledLabel = styled.span<{ $isActive: boolean }>`
    position: relative;
    overflow: hidden;

    ${({ $isActive }) =>
        $isActive &&
        css`
            &::after {
                content: '';
                position: absolute;
                inset: 0;
                transform: translateX(-100%);
                opacity: 0.7;
                background: linear-gradient(
                    90deg,
                    transparent,
                    var(--bg-subtle-primary-default, #ffffff),
                    transparent
                );
                animation: ${shimmer} var(--motion-shimmer, 1600ms ease-in-out)
                    infinite;
            }

            ${media.reducedMotion} {
                &::after {
                    content: none;
                }
            }
        `}
`;

export const StyledElapsed = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);
`;

export const StyledChevron = styled.span<{ $isOpen: boolean }>`
    display: flex;
    transform: rotate(${({ $isOpen }) => ($isOpen ? '180deg' : '0deg')});
    transition: transform var(--motion-disclosure-enter, 200ms ease);

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledSteps = styled.ol`
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0;
    list-style: none;
    animation: ${fadeInUp} var(--motion-disclosure-enter, 200ms ease);
`;

export const StyledStep = styled.li`
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    padding-bottom: var(--spacing-10px, 10px);
    overflow-wrap: anywhere;

    &:last-child {
        padding-bottom: 0;
    }

    &:not(:last-child)::before {
        content: '';
        position: absolute;
        top: 22px;
        bottom: 0;
        left: 8px;
        width: 2px;
        border-radius: var(--corner-radius-full, 9999px);
        background: ${SURFACES.track};
    }
`;

export const StyledStepText = styled.span<{ $isPending: boolean }>`
    display: flex;
    flex-direction: column;
    color: ${({ $isPending }) =>
        $isPending
            ? 'var(--text-emphasis-secondary-default, #5b6271)'
            : 'var(--text-emphasis-primary-default, #16191d)'};
`;

export const StyledStepDescription = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: 18px;
`;

export const StyledStepIcon = styled.span<{ $isActive: boolean }>`
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: var(--line-height-22px, 22px);

    ${({ $isActive }) =>
        $isActive &&
        css`
            animation: ${pulse} var(--motion-pulse, 1600ms ease-in-out) infinite;

            ${media.reducedMotion} {
                animation: none;
            }
        `}
`;
