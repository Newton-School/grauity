import { css, styled } from 'styled-components';

import { media } from '../../foundations';
import { StyledCardProps } from './types';

const CARD_VARIANT_STYLES_MAPPING = {
    outlined: css`
        border-color: var(--border-subtle-primary-default, #e1e5ea);
        background: var(--bg-subtle-primary-default, #ffffff);
    `,
    elevated: css`
        border-color: var(--border-subtle-primary-disabled, #edeff3);
        background: var(--bg-subtle-primary-default, #ffffff);
        box-shadow: var(
            --elevation-raised,
            0px 1px 4px 0px rgba(51, 51, 51, 0.12)
        );
    `,
    filled: css`
        background: var(--bg-subtle-secondary-default, #f6f7f9);
    `,
};

const getHoverBackground = ({ $variant }: StyledCardProps) =>
    $variant === 'filled'
        ? 'var(--bg-subtle-tertiary-default, #edeff3)'
        : 'var(--bg-subtle-primary-hover, #f6f7f9)';

const interactiveStyles = css<StyledCardProps>`
    transition: background-color var(--motion-control-hover, 100ms ease);

    ${media.hover} {
        &:hover {
            background-color: ${getHoverBackground};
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

export const StyledCard = styled.div<StyledCardProps>`
    position: relative;
    box-sizing: border-box;
    min-width: 0;
    padding: ${({ $padding }) => `var(--spacing-${$padding}, ${$padding})`};
    border: 1px solid transparent;
    border-radius: var(--corner-radius-12px, 12px);
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');

    ${({ $variant }) => CARD_VARIANT_STYLES_MAPPING[$variant]}
    ${({ $isInteractive }) => $isInteractive && interactiveStyles}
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
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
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
