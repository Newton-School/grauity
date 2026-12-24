import { styled } from 'styled-components';

import { COMPONENT_COLORS, media, SURFACES } from '../../foundations';

export const StyledGlide = styled.span`
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    background: var(--glide-color, ${SURFACES.track});
    opacity: 0;
    pointer-events: none;
    transition: background-color var(--motion-control-press, 150ms ease-out),
        opacity var(--motion-control-press, 150ms ease-out);

    &[data-color='error'] {
        background: ${COMPONENT_COLORS.error.subtle};
    }

    ${media.reducedMotion} {
        transition: none;
    }

    ${media.forcedColors} {
        display: none;
    }
`;
