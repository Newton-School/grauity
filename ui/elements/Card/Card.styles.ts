import { css, styled } from 'styled-components';

import {
    ELEVATIONS,
    focusRing,
    glassSurface,
    liftOnHover,
    media,
    pointerLight,
    raisedSurface,
    SURFACES,
} from '../../foundations';
import { StyledCardProps } from './types';

const CARD_VARIANT_STYLES_MAPPING = {
    outlined: raisedSurface,
    elevated: css`
        ${raisedSurface}
        box-shadow: ${ELEVATIONS.lift};
    `,
    filled: css`
        border: 1px solid transparent;
        background: ${SURFACES.sunken};
        box-shadow: inset 0 0 0 1px ${SURFACES.line};
    `,
    glass: glassSurface,
};

const interactiveStyles = css<StyledCardProps>`
    ${liftOnHover}
    ${pointerLight}

    ${media.hover} {
        &:hover > [data-card-action] {
            box-shadow: inset 0 0 0 1px ${SURFACES.line};
        }
    }

    :where(&) > :where(:not([data-card-action])) {
        position: relative;
        pointer-events: none;
    }

    :where(&)
        :where(a, button, input, select, textarea, label, summary, [tabindex]) {
        pointer-events: auto;
    }
`;

const tiltStyles = css`
    && {
        transform: perspective(900px) rotateX(calc(var(--tilt-y, 0) * -5deg))
            rotateY(calc(var(--tilt-x, 0) * 6deg));
        transition: transform var(--motion-lift, 250ms ease-out),
            box-shadow var(--motion-lift, 250ms ease-out);
    }

    ${media.hover} {
        &&:hover {
            transition-duration: var(--motion-duration-100ms, 100ms);
        }
    }

    ${media.reducedMotion} {
        && {
            transform: none;
        }
    }
`;

export const StyledCard = styled.div<StyledCardProps>`
    position: relative;
    box-sizing: border-box;
    min-width: 0;
    --card-padding: ${({ $padding }) =>
        `var(--spacing-${$padding}, ${$padding})`};
    padding: var(--card-padding);
    border-radius: var(--corner-radius-12px, 12px);
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');

    ${({ $variant }) => CARD_VARIANT_STYLES_MAPPING[$variant]}
    ${({ $isInteractive }) => $isInteractive && interactiveStyles}
    ${({ $shouldTiltOnHover }) => $shouldTiltOnHover && tiltStyles}
`;

export const StyledCardAction = styled.button`
    position: absolute;
    inset: -1px;
    padding: 0;
    border: none;
    border-radius: inherit;
    outline: none;
    background: transparent;
    cursor: pointer;

    &:focus-visible {
        ${focusRing}
    }
`;

const StyledCardSection = styled.div`
    min-width: 0;

    & + & {
        margin-top: var(--spacing-12px, 12px);
    }
`;

export const StyledCardHeader = styled(StyledCardSection)`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--spacing-12px, 12px);
`;

export const StyledCardBody = styled(StyledCardSection)``;

export const StyledCardFooter = styled(StyledCardSection)`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-8px, 8px);
`;

export const StyledCardMedia = styled.div`
    position: relative;
    margin: calc(-1 * var(--card-padding));
    margin-bottom: var(--card-padding);
    overflow: hidden;
    border-radius: var(--corner-radius-12px, 12px)
        var(--corner-radius-12px, 12px) 0 0;

    & > img,
    & > video {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`;
