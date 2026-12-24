import { keyframes } from 'styled-components';

export const spin = keyframes`
    to { transform: rotate(360deg); }
`;

export const shimmer = keyframes`
    to { transform: translateX(100%); }
`;

export const halo = keyframes`
    from { opacity: 0.55; transform: scale(0.6); }
    to { opacity: 0; transform: scale(1); }
`;

export const settle = keyframes`
    from { transform: scale(0.4); }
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

export const cascadeIn = keyframes`
    from {
        opacity: 0;
        filter: blur(var(--motion-distance-4px, 4px));
        transform: translateY(var(--motion-distance-8px, 8px));
    }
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

export const draw = keyframes`
    from { stroke-dashoffset: 1; }
    to { stroke-dashoffset: 0; }
`;
