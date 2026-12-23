import { keyframes } from 'styled-components';

export const spin = keyframes`
    to { transform: rotate(360deg); }
`;

export const shimmer = keyframes`
    to { transform: translateX(100%); }
`;

export const pulse = keyframes`
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
`;

export const fadeIn = keyframes`
    from { opacity: 0; }
`;

export const fadeInUp = keyframes`
    from {
        opacity: 0;
        transform: translateY(var(--motion-distance-8px, 8px));
    }
`;

export const scaleIn = keyframes`
    from {
        opacity: 0;
        transform: scale(var(--motion-popover-scale, 0.96));
    }
`;
