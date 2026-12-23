import { css, styled } from 'styled-components';

import { fadeInUp, media, pulse, shimmer } from '../../foundations';

export const StyledChatThinking = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-8px, 8px);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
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

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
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
                animation: ${shimmer} 1.6s linear infinite;
            }

            ${media.reducedMotion} {
                &::after {
                    content: none;
                }
            }
        `}
`;

export const StyledElapsed = styled.span`
    font-variant-numeric: tabular-nums;
`;

export const StyledChevron = styled.span<{ $isOpen: boolean }>`
    transform: rotate(${({ $isOpen }) => ($isOpen ? '180deg' : '0deg')});
    transition: transform var(--motion-disclosure-enter, 200ms ease);

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledSteps = styled.ol`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    padding: 0 0 0 var(--spacing-12px, 12px);
    border-left: 2px solid var(--border-subtle-primary-default, #e1e5ea);
    list-style: none;
    animation: ${fadeInUp} var(--motion-disclosure-enter, 200ms ease);
`;

export const StyledStep = styled.li`
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-8px, 8px);
    overflow-wrap: anywhere;
`;

export const StyledStepIcon = styled.span<{ $isActive: boolean }>`
    display: flex;
    align-items: center;
    flex: 0 0 auto;
    height: var(--line-height-22px, 22px);

    ${({ $isActive }) =>
        $isActive &&
        css`
            animation: ${pulse} 1.2s ease-in-out infinite;

            ${media.reducedMotion} {
                animation: none;
            }
        `}
`;
