import { styled } from 'styled-components';

import { SURFACES } from '../../foundations';

export const StyledStepButtons = styled.span`
    display: flex;
    align-items: center;
    padding: 2px;
    border-radius: var(--corner-radius-8px, 8px);
    background: ${SURFACES.track};

    & > button + button {
        margin-left: 5px;

        &::before {
            content: '';
            position: absolute;
            top: 5px;
            bottom: 5px;
            left: -3px;
            width: 1px;
            background: ${SURFACES.line};
        }
    }

    & > button {
        position: relative;
        overflow: visible;
    }

    & > button:disabled {
        pointer-events: none;
    }
`;
