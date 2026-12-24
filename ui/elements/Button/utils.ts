import { css } from 'styled-components';

import { BUTTON_COLORS_ENUM, BUTTON_VARIANTS_ENUM } from './constants';
import { ButtonColors, ButtonElementProps, ButtonVariants } from './types';

export const getSolidColor = (color: ButtonColors) =>
    color === BUTTON_COLORS_ENUM.NEUTRAL
        ? 'var(--bg-subtle-invert-primary-default, #16191d)'
        : `var(--bg-emphasis-${color}-default)`;

export const getHoverColor = (color: ButtonColors) =>
    `var(--bg-emphasis-${color}-hover)`;

const getHoverBackground = (color: ButtonColors) =>
    color === BUTTON_COLORS_ENUM.NEUTRAL
        ? 'var(--bg-subtle-primary-hover, #f6f7f9)'
        : `var(--bg-subtle-${color}-default)`;

const getVariantStyles = (variant: ButtonVariants, color: ButtonColors) => {
    const isNeutral = color === BUTTON_COLORS_ENUM.NEUTRAL;
    const colorSpace = isNeutral ? 'primary' : color;
    const disabledText = `color: var(--text-emphasis-${colorSpace}-disabled);`;

    switch (variant) {
        case BUTTON_VARIANTS_ENUM.PRIMARY: {
            const background = isNeutral
                ? '--bg-subtle-invert-primary'
                : `--bg-emphasis-${color}`;
            const text = isNeutral ? 'invert-primary' : 'white';

            return {
                base: `
                    background: var(${background}-default);
                    color: var(--text-emphasis-${text}-default);
                    border: none;
                `,
                hover: `background: var(${background}-hover);`,
                disabled: `
                    background: var(${background}-disabled);
                    color: var(--text-emphasis-white-disabled, #f6f7f9);
                `,
            };
        }
        case BUTTON_VARIANTS_ENUM.SECONDARY:
            return {
                base: `
                    color: var(--text-emphasis-${colorSpace}-default);
                    border: 1.5px solid
                        var(--border-subtle-${colorSpace}-default);
                    background: var(--bg-subtle-primary-default, #ffffff);
                `,
                hover: `background: ${getHoverBackground(color)};`,
                disabled: `
                    border: 1.5px solid
                        var(--border-subtle-${colorSpace}-disabled);
                    ${disabledText}
                `,
            };
        case BUTTON_VARIANTS_ENUM.TERTIARY:
            return {
                base: `
                    color: var(--text-emphasis-${colorSpace}-default);
                    border: none;
                    background: transparent;
                `,
                hover: `background: ${getHoverBackground(color)};`,
                disabled: disabledText,
            };
        case BUTTON_VARIANTS_ENUM.TEXT:
            return {
                base: `
                    color: var(--text-emphasis-${colorSpace}-default);
                    border: none;
                    background: transparent;
                `,
                hover: '',
                disabled: disabledText,
            };
        default:
            return null;
    }
};

export const getButtonStyles = ({
    variant = 'primary',
    color = 'brand',
    isInert = false,
}: {
    variant: ButtonVariants;
    color: ButtonColors;
    isInert?: boolean;
}) => {
    const styles = getVariantStyles(variant, color);
    if (!styles) {
        return css``;
    }

    const ringColor = color === BUTTON_COLORS_ENUM.NEUTRAL ? 'primary' : color;

    return css`
        ${styles.base}
        outline: 0px solid transparent;

        ${isInert && styles.disabled}

        ${!isInert &&
        css`
            &:hover:not([disabled]) {
                ${styles.hover}
            }
        `}

        &:focus {
            outline: 0px solid transparent;
        }

        &:focus-visible {
            outline: 3px solid var(--border-subtle-${ringColor}-default);
        }

        &:disabled {
            ${styles.disabled}
        }
    `;
};

export const getButtonElementProps = ({
    as,
    href,
    target,
    rel,
    type,
    tabIndex,
    isDisabled,
}: ButtonElementProps) => {
    const element = as || (href ? 'a' : 'button');

    if (element === 'button') {
        return { type, tabIndex, disabled: isDisabled };
    }

    if (isDisabled) {
        return {
            as: href ? 'a' : element,
            role: href ? 'link' : undefined,
            tabIndex: -1,
            'aria-disabled': true,
            $isInert: true,
        };
    }

    return {
        as: element,
        href,
        target,
        rel: rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined),
        tabIndex,
    };
};
