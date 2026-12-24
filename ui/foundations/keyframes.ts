import { keyframes } from 'styled-components';

export const fadeIn = keyframes`
    from { opacity: 0; }
`;

export const popIn = keyframes`
    from {
        opacity: 0;
        filter: blur(3px);
        transform: scale(0.4);
    }
`;

export const popOut = keyframes`
    to {
        opacity: 0;
        filter: blur(3px);
        transform: scale(0.4);
    }
`;

export const pulse = keyframes`
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
`;
