import { css } from 'styled-components';

import { TypographyAsType, TypographyVariantType } from './types';

export const TYPOGRAPHY_VARIANTS_ENUM: { [x: string]: TypographyVariantType } =
    {
        // Display
        DISPLAY_BD_D1: 'display-bd-d1',
        DISPLAY_BD_D2: 'display-bd-d2',
        DISPLAY_BD_D3: 'display-bd-d3',
        // Heading
        HEADING_SB_H1: 'heading-sb-h1',
        HEADING_SB_H2: 'heading-sb-h2',
        HEADING_SB_H3: 'heading-sb-h3',
        HEADING_SB_H4: 'heading-sb-h4',
        HEADING_SB_H5: 'heading-sb-h5',
        HEADING_SB_H6: 'heading-sb-h6',
        // Pragraph Semibold
        PARAGRAPH_SB_P1: 'paragraph-sb-p1',
        PARAGRAPH_SB_P2: 'paragraph-sb-p2',
        PARAGRAPH_SB_P3: 'paragraph-sb-p3',
        PARAGRAPH_SB_P4: 'paragraph-sb-p4',
        PARAGRAPH_SB_L1: 'paragraph-sb-l1',
        PARAGRAPH_SB_L2: 'paragraph-sb-l2',
        // Paragraph Medium
        PARAGRAPH_MD_P1: 'paragraph-md-p1',
        PARAGRAPH_MD_P2: 'paragraph-md-p2',
        PARAGRAPH_MD_P3: 'paragraph-md-p3',
        PARAGRAPH_MD_P4: 'paragraph-md-p4',
        PARAGRAPH_MD_C1: 'paragraph-md-c1',
        PARAGRAPH_MD_L1: 'paragraph-md-l1',
        PARAGRAPH_MD_L2: 'paragraph-md-l2',
        // Overline
        OVERLINE_SB_OL1: 'overline-sb-ol1',
        OVERLINE_SB_OL2: 'overline-sb-ol2',
        // Action
        ACTION_SB_P1: 'action-sb-p1',
        ACTION_SB_P2: 'action-sb-p2',
        ACTION_SB_LK1: 'action-sb-lk1',
    };

export const TYPOGRAPHY_VARIANTS = Object.freeze(
    Object.values(TYPOGRAPHY_VARIANTS_ENUM)
);

export const TYPOGRAPHY_AS_ENUM: { [x: string]: TypographyAsType } = {
    H1: 'h1',
    H2: 'h2',
    H3: 'h3',
    H4: 'h4',
    H5: 'h5',
    H6: 'h6',
    P: 'p',
    SPAN: 'span',
    DIV: 'div',
    LABEL: 'label',
    CAPTION: 'caption',
    CODE: 'code',
    AUTO: 'auto',
};

export const TYPOGRAPHY_AS_LIST = Object.freeze(
    Object.values(TYPOGRAPHY_AS_ENUM)
);

/**
 * Mapping of Typography `variant` to CSS styles.
 */
export const TYPOGRAPHY_VARIANT_STYLES_MAPPING = {
    // Display
    [TYPOGRAPHY_VARIANTS_ENUM.DISPLAY_BD_D1]: css`
        font-size: var(--font-size-76px, 76px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-92px, 92px);
        letter-spacing: var(--letter-spacing-ls-00, 0px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.DISPLAY_BD_D2]: css`
        font-size: var(--font-size-64px, 64px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-76px, 76px);
        letter-spacing: var(--letter-spacing-ls-00, 0px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.DISPLAY_BD_D3]: css`
        font-size: var(--font-size-52px, 52px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-64px, 64px);
        letter-spacing: var(--letter-spacing-ls-00, 0px);
    `,
    // Heading
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H1]: css`
        font-size: var(--font-size-40px, 40px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-48px, 48px);
        letter-spacing: var(--letter-spacing-ls-00, 0px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H2]: css`
        font-size: var(--font-size-36px, 36px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-42px, 42px);
        letter-spacing: var(--letter-spacing-ls-00, 0px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H3]: css`
        font-size: var(--font-size-28px, 28px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-32px, 32px);
        letter-spacing: var(--letter-spacing-ls-00, 0px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H4]: css`
        font-size: var(--font-size-24px, 24px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-28px, 28px);
        letter-spacing: var(--letter-spacing-ls-00, 0px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H5]: css`
        font-size: var(--font-size-20px, 20px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-24px, 24px);
        letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H6]: css`
        font-size: var(--font-size-16px, 16px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-20px, 20px);
        letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    `,
    // Pragraph Semibold
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_P1]: css`
        font-size: var(--font-size-18px, 18px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-28px, 28px);
        letter-spacing: var(--letter-spacing-ls-20, 0.06px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_P2]: css`
        font-size: var(--font-size-16px, 16px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-26px, 26px);
        letter-spacing: var(--letter-spacing-ls-20, 0.06px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_P3]: css`
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-22px, 22px);
        letter-spacing: var(--letter-spacing-ls-10, 0.016px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_P4]: css`
        font-size: var(--font-size-12px, 12px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-18px, 18px);
        letter-spacing: var(--letter-spacing-ls-20, 0.06px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_L1]: css`
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-16px, 16px);
        letter-spacing: var(--letter-spacing-ls-50, 0.4px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_L2]: css`
        font-size: var(--font-size-12px, 12px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-14px, 14px);
        letter-spacing: var(--letter-spacing-ls-40, 0.25px);
    `,
    // Paragraph Medium
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_P1]: css`
        font-size: var(--font-size-18px, 18px);
        font-weight: var(--font-weight-500, 500);
        line-height: var(--line-height-28px, 28px);
        letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_P2]: css`
        font-size: var(--font-size-16px, 16px);
        font-weight: var(--font-weight-450, 450);
        line-height: var(--line-height-26px, 26px);
        letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_P3]: css`
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-450, 450);
        line-height: var(--line-height-22px, 22px);
        letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_P4]: css`
        font-size: var(--font-size-12px, 12px);
        font-weight: var(--font-weight-450, 450);
        line-height: var(--line-height-18px, 18px);
        letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_C1]: css`
        font-family: 'Fira Code';
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-450, 450);
        line-height: var(--line-height-20px, 20px);
        letter-spacing: var(--letter-spacing-ls-00, 0px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_L1]: css`
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-450, 450);
        line-height: var(--line-height-16px, 16px);
        letter-spacing: var(--letter-spacing-ls-60, 0.5px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_L2]: css`
        font-size: var(--font-size-12px, 12px);
        font-weight: var(--font-weight-450, 450);
        line-height: var(--line-height-14px, 14px);
        letter-spacing: var(--letter-spacing-ls-50, 0.4px);
    `,
    // Overline
    [TYPOGRAPHY_VARIANTS_ENUM.OVERLINE_SB_OL1]: css`
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-16px, 16px);
        letter-spacing: var(--letter-spacing-ls-70, 1.6px);
        text-transform: uppercase;
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.OVERLINE_SB_OL2]: css`
        font-size: var(--font-size-11px, 11px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-12px, 12px);
        letter-spacing: var(--letter-spacing-ls-80, 2px);
        text-transform: uppercase;
    `,
    // Action
    [TYPOGRAPHY_VARIANTS_ENUM.ACTION_SB_P1]: css`
        font-size: var(--font-size-16px, 16px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-26px, 26px);
        letter-spacing: var(--letter-spacing-ls-20, 0.06px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.ACTION_SB_P2]: css`
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-22px, 22px);
        letter-spacing: var(--letter-spacing-ls-50, 0.4px);
    `,
    [TYPOGRAPHY_VARIANTS_ENUM.ACTION_SB_LK1]: css`
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-550, 550);
        line-height: var(--line-height-16px, 16px);
        letter-spacing: var(--letter-spacing-ls-80, 2px);
        text-transform: uppercase;
    `,
};

/**
 * Mapping of typography `variant` to `as` type, will be useful when Typography `as` is set to `auto`.
 */
export const TYPOGRAPHY_VARIANT_AS_MAPPING = {
    // Display
    [TYPOGRAPHY_VARIANTS_ENUM.DISPLAY_BD_D1]: TYPOGRAPHY_AS_ENUM.H1,
    [TYPOGRAPHY_VARIANTS_ENUM.DISPLAY_BD_D2]: TYPOGRAPHY_AS_ENUM.H2,
    [TYPOGRAPHY_VARIANTS_ENUM.DISPLAY_BD_D3]: TYPOGRAPHY_AS_ENUM.H3,
    // Heading
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H1]: TYPOGRAPHY_AS_ENUM.H1,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H2]: TYPOGRAPHY_AS_ENUM.H2,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H3]: TYPOGRAPHY_AS_ENUM.H3,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H4]: TYPOGRAPHY_AS_ENUM.H4,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H5]: TYPOGRAPHY_AS_ENUM.H5,
    [TYPOGRAPHY_VARIANTS_ENUM.HEADING_SB_H6]: TYPOGRAPHY_AS_ENUM.H6,
    // Pragraph Semibold
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_P1]: TYPOGRAPHY_AS_ENUM.P,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_P2]: TYPOGRAPHY_AS_ENUM.P,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_P3]: TYPOGRAPHY_AS_ENUM.P,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_P4]: TYPOGRAPHY_AS_ENUM.P,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_L1]: TYPOGRAPHY_AS_ENUM.LABEL,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_SB_L2]: TYPOGRAPHY_AS_ENUM.LABEL,
    // Paragraph Medium
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_P1]: TYPOGRAPHY_AS_ENUM.P,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_P2]: TYPOGRAPHY_AS_ENUM.P,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_P3]: TYPOGRAPHY_AS_ENUM.P,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_P4]: TYPOGRAPHY_AS_ENUM.P,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_C1]: TYPOGRAPHY_AS_ENUM.CODE,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_L1]: TYPOGRAPHY_AS_ENUM.LABEL,
    [TYPOGRAPHY_VARIANTS_ENUM.PARAGRAPH_MD_L2]: TYPOGRAPHY_AS_ENUM.LABEL,
    // Overline
    [TYPOGRAPHY_VARIANTS_ENUM.OVERLINE_SB_OL1]: TYPOGRAPHY_AS_ENUM.P,
    [TYPOGRAPHY_VARIANTS_ENUM.OVERLINE_SB_OL2]: TYPOGRAPHY_AS_ENUM.P,
    // Action
    [TYPOGRAPHY_VARIANTS_ENUM.ACTION_SB_P1]: TYPOGRAPHY_AS_ENUM.SPAN,
    [TYPOGRAPHY_VARIANTS_ENUM.ACTION_SB_P2]: TYPOGRAPHY_AS_ENUM.SPAN,
    [TYPOGRAPHY_VARIANTS_ENUM.ACTION_SB_LK1]: TYPOGRAPHY_AS_ENUM.SPAN,
};
