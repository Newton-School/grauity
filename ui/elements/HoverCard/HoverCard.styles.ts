import { m } from 'framer-motion';
import { styled } from 'styled-components';

import { ELEVATIONS, radius, SURFACES } from '../../foundations';

export const StyledHoverCard = styled(m.div)<{ $maxWidth: string }>`
    corner-shape: var(--corner-shape, round);
    position: fixed;
    top: 0;
    left: 0;
    z-index: var(--z-index-tooltip, 3000);
    box-sizing: border-box;
    width: max-content;
    max-width: min(${({ $maxWidth }) => $maxWidth}, calc(100vw - 16px));
    padding: var(--spacing-16px, 16px);
    border: 1px solid ${SURFACES.line};
    border-radius: ${radius(12)};
    background: ${SURFACES.overlay};
    backdrop-filter: var(--backdrop-filter, none);
    box-shadow: ${ELEVATIONS.popover};
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: 22px;
    text-align: left;
    overflow-wrap: anywhere;
    overflow-y: auto;
`;
