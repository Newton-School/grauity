import { styled } from 'styled-components';

export const StyledStepButtons = styled.span`
    display: flex;
    gap: var(--spacing-4px, 4px);

    & > button:disabled {
        pointer-events: none;
    }
`;
