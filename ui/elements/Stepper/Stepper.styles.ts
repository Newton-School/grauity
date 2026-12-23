import { styled } from 'styled-components';

import { TimelineSize } from '../Timeline/types';
import { StepStatus } from './types';

export const StyledStepNumber = styled.span<{ $size: TimelineSize }>`
    font-family: var(--font-family, 'Mona Sans');
    font-size: ${({ $size }) =>
        $size === 'small'
            ? 'var(--font-size-10px, 10px)'
            : 'var(--font-size-12px, 12px)'};
    font-weight: var(--font-weight-550, 550);
    line-height: 1;
`;

export const StyledStepButton = styled.button`
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-align: inherit;
    cursor: pointer;
    outline: none;

    &::after {
        content: '';
        position: absolute;
        inset: 0 var(--spacing-8px, 8px) 0 0;
        z-index: 2;
        border-radius: var(--corner-radius-8px, 8px);
    }

    &:hover {
        text-decoration: underline;
    }

    &:focus-visible::after {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledStepperCompact = styled.div`
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-12px, 12px);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledStepperCompactText = styled.div`
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledStepperTrack = styled.div`
    height: 4px;
    margin-top: var(--spacing-8px, 8px);
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--bg-subtle-tertiary-default, #edeff3);
    overflow: hidden;
`;

export const StyledStepperBar = styled.div<{
    $progress: number;
    $status: StepStatus;
}>`
    height: 100%;
    border-radius: inherit;
    background: ${({ $status }) =>
        ({
            completed: 'var(--bg-emphasis-success-default, #009965)',
            failed: 'var(--bg-emphasis-error-default, #d22d3a)',
            current: 'var(--bg-emphasis-brand-default, #0673f9)',
            pending: 'var(--bg-emphasis-brand-default, #0673f9)',
        }[$status])};
    transform: translateX(${({ $progress }) => ($progress - 1) * 100}%);
    transition: transform var(--motion-progress, 400ms ease);
`;
