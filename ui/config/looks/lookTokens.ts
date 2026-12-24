import { media } from '../../foundations/breakpoints';
import {
    DARK_SURFACE,
    LIGHT_ELEVATION,
    LIGHT_SURFACE,
} from '../../themes/foundationTokens';
import { CustomLook, Look, LookName, TokenOverrides } from '../types';
import { getLensFilter } from './lens';

type Tokens = Record<string, string>;

interface ThemedTokens {
    light: Tokens;
    dark: Tokens;
}

const LENS_STRENGTH = 44;

const withPrefix = (prefix: string, values: Record<string, string>): Tokens =>
    Object.keys(values).reduce(
        (tokens, name) => ({ ...tokens, [`${prefix}-${name}`]: values[name] }),
        {}
    );

const mix = (color: string, percent: number) =>
    `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const BRAND = 'var(--bg-emphasis-brand-default, #0673f9)';
const PURPLE = 'var(--bg-emphasis-purple-default, #6138d3)';
const ACCENT = `var(--look-accent, ${BRAND})`;
const ACCENT_END = `var(--look-accent-end, ${PURPLE})`;

const getNight = (percent: number) =>
    mix(
        'color-mix(in srgb, var(--brand-900, #002452) 24%, var(--neutral-1000, #0b0c0e))',
        percent
    );

const getTints = (percent: number, base = 'transparent'): Tokens => ({
    'bg-subtle-tertiary-default': `color-mix(in srgb, var(--neutral-600, #8c95a6) ${percent}%, ${base})`,
    ...['brand', 'success', 'warning', 'error', 'yellow', 'purple'].reduce(
        (tints, color) => {
            return {
                ...tints,
                [`bg-subtle-${color}-default`]: `color-mix(in srgb, var(--bg-emphasis-${color}-default) ${percent}%, ${base})`,
            };
        },
        {}
    ),
});

const RESET: Tokens = {
    'backdrop-filter': 'none',
    'alpha-solid': '100%',
    'solid-ring': '0px',
    'solid-glow': '0px',
    'solid-glow-strength': '0%',
    'solid-text-glow': '0px',
};

const getElevations = (edge: string, shadows: Record<string, string>) =>
    withPrefix(
        'elevation',
        Object.keys(shadows).reduce(
            (all, level) => ({ ...all, [level]: `${edge}, ${shadows[level]}` }),
            {}
        )
    );

const FROST_EDGE = {
    light: 'inset 0px 1px 0px rgba(255, 255, 255, 0.9), inset 0px 0px 0px 1px rgba(255, 255, 255, 0.36)',
    dark: 'inset 0px 1px 0px rgba(255, 255, 255, 0.24), inset 0px 0px 0px 1px rgba(255, 255, 255, 0.05)',
};

const LIQUID_EDGE = {
    light: 'inset 0.5px 1px 1px rgba(255, 255, 255, 1), inset -0.5px -1px 1px rgba(255, 255, 255, 0.72), inset 0px 0px 14px rgba(255, 255, 255, 0.44), inset 0px -10px 20px -12px rgba(0, 36, 82, 0.16)',
    dark: 'inset 0.5px 1px 1px rgba(255, 255, 255, 0.56), inset -0.5px -1px 1px rgba(255, 255, 255, 0.24), inset 0px 0px 14px rgba(255, 255, 255, 0.08), inset 0px -10px 20px -12px rgba(0, 0, 0, 0.5)',
};

const getTextTokens = (
    ink: string,
    shades: Record<string, string>
): Tokens => ({
    'text-emphasis-secondary-default': `rgba(${ink}, 0.84)`,
    'text-emphasis-primary-disabled': `rgba(${ink}, 0.72)`,
    ...Object.keys(shades).reduce(
        (tokens, color) => ({
            ...tokens,
            [`text-emphasis-${color}-default`]: shades[color],
        }),
        {}
    ),
});

const TEXT = {
    light: getTextTokens('22, 25, 29', {
        brand: 'var(--brand-700, #004599)',
        success: 'var(--success-700, #005c3d)',
        warning: 'var(--warning-700, #802d00)',
        error: 'var(--error-600, #a01b22)',
        yellow: 'var(--yellow-800, #5c2900)',
        purple: 'var(--purple-700, #46279b)',
    }),
    dark: {
        ...getTextTokens('255, 255, 255', {
            brand: 'var(--brand-200, #94c4ff)',
            success: 'var(--success-200, #7ee7b8)',
            warning: 'var(--warning-200, #ffb286)',
            error: 'var(--error-200, #fa9499)',
            yellow: 'var(--yellow-200, #ffd580)',
            purple: 'var(--purple-200, #cebcfe)',
        }),
        'text-emphasis-white-disabled': 'rgba(255, 255, 255, 0.72)',
    },
};

const GLASS: ThemedTokens = {
    light: {
        ...RESET,
        ...getTints(16, 'rgba(255, 255, 255, 0.72)'),
        ...TEXT.light,
        ...getElevations(FROST_EDGE.light, {
            control: '0px 1px 3px rgba(0, 36, 82, 0.12)',
            card: '0px 8px 24px -8px rgba(0, 36, 82, 0.16)',
            lift: '0px 24px 48px -16px rgba(0, 36, 82, 0.28)',
            popover: '0px 24px 48px -12px rgba(0, 36, 82, 0.28)',
            floating: '0px 32px 64px -16px rgba(0, 36, 82, 0.32)',
            dialog: '0px 48px 96px -24px rgba(0, 36, 82, 0.4)',
        }),
        'bg-subtle-raised-default': 'rgba(255, 255, 255, 0.72)',
        'bg-subtle-overlay-default': 'rgba(255, 255, 255, 0.84)',
        'bg-subtle-sunken-default': 'rgba(255, 255, 255, 0.44)',
        'bg-subtle-control-default': 'rgba(255, 255, 255, 0.8)',
        'border-subtle-surface-default': 'rgba(22, 25, 29, 0.1)',
        'bg-subtle-track-default': 'rgba(22, 25, 29, 0.1)',
        'backdrop-filter': 'blur(24px) saturate(1.8)',
        'bg-subtle-primary-default': 'rgba(255, 255, 255, 0.72)',
        'bg-subtle-primary-hover': 'rgba(255, 255, 255, 0.88)',
        'bg-subtle-secondary-default': 'rgba(255, 255, 255, 0.36)',
    },
    dark: {
        ...RESET,
        ...getTints(26, 'rgba(11, 12, 14, 0.56)'),
        ...TEXT.dark,
        ...getElevations(FROST_EDGE.dark, {
            control: '0px 1px 3px rgba(0, 0, 0, 0.4)',
            card: '0px 8px 24px -8px rgba(0, 0, 0, 0.5)',
            lift: '0px 24px 48px -16px rgba(0, 0, 0, 0.7)',
            popover: '0px 24px 48px -12px rgba(0, 0, 0, 0.7)',
            floating: '0px 32px 64px -16px rgba(0, 0, 0, 0.72)',
            dialog: '0px 48px 96px -24px rgba(0, 0, 0, 0.8)',
        }),
        'bg-subtle-raised-default': 'rgba(22, 25, 29, 0.72)',
        'bg-subtle-overlay-default': 'rgba(22, 25, 29, 0.84)',
        'bg-subtle-sunken-default': 'rgba(0, 0, 0, 0.2)',
        'bg-subtle-control-default': 'rgba(11, 12, 14, 0.6)',
        'border-subtle-surface-default': 'rgba(255, 255, 255, 0.14)',
        'bg-subtle-track-default': 'rgba(255, 255, 255, 0.14)',
        'backdrop-filter': 'blur(24px) saturate(1.8)',
        'bg-subtle-primary-default': 'rgba(22, 25, 29, 0.72)',
        'bg-subtle-primary-hover': 'rgba(255, 255, 255, 0.12)',
        'bg-subtle-secondary-default': 'rgba(255, 255, 255, 0.07)',
    },
};

const LIQUID_GLASS: ThemedTokens = {
    light: {
        ...GLASS.light,
        ...getTints(18, 'rgba(255, 255, 255, 0.76)'),
        ...getElevations(LIQUID_EDGE.light, {
            control: '0px 2px 6px rgba(0, 36, 82, 0.14)',
            card: '0px 10px 28px -8px rgba(0, 36, 82, 0.2)',
            lift: '0px 28px 56px -16px rgba(0, 36, 82, 0.32)',
            popover: '0px 24px 56px -12px rgba(0, 36, 82, 0.32)',
            floating: '0px 32px 64px -16px rgba(0, 36, 82, 0.36)',
            dialog: '0px 48px 96px -24px rgba(0, 36, 82, 0.44)',
        }),
        'bg-subtle-raised-default': 'rgba(255, 255, 255, 0.6)',
        'bg-subtle-overlay-default': 'rgba(255, 255, 255, 0.76)',
        'bg-subtle-sunken-default': 'rgba(255, 255, 255, 0.36)',
        'bg-subtle-control-default': 'rgba(255, 255, 255, 0.76)',
        'backdrop-filter': 'blur(10px) saturate(1.8) brightness(1.06)',
        'bg-subtle-primary-default': 'rgba(255, 255, 255, 0.64)',
        'bg-subtle-primary-hover': 'rgba(255, 255, 255, 0.8)',
        'alpha-solid': '94%',
    },
    dark: {
        ...GLASS.dark,
        ...getTints(28, 'rgba(11, 12, 14, 0.6)'),
        ...getElevations(LIQUID_EDGE.dark, {
            control: '0px 2px 6px rgba(0, 0, 0, 0.4)',
            card: '0px 10px 28px -8px rgba(0, 0, 0, 0.5)',
            lift: '0px 28px 56px -16px rgba(0, 0, 0, 0.72)',
            popover: '0px 24px 56px -12px rgba(0, 0, 0, 0.72)',
            floating: '0px 32px 64px -16px rgba(0, 0, 0, 0.72)',
            dialog: '0px 48px 96px -24px rgba(0, 0, 0, 0.8)',
        }),
        'bg-subtle-raised-default': 'rgba(22, 25, 29, 0.64)',
        'bg-subtle-overlay-default': 'rgba(22, 25, 29, 0.76)',
        'backdrop-filter': 'blur(10px) saturate(1.8) brightness(0.9)',
        'bg-subtle-primary-default': 'rgba(22, 25, 29, 0.64)',
        'alpha-solid': '92%',
    },
};

const getNeonElevations = (ring: number, near: number, far: number) =>
    Object.keys(LIGHT_ELEVATION).reduce<Tokens>((tokens, level, index) => {
        const spread = 10 + index * 5;
        return {
            ...tokens,
            [`elevation-${level}`]: [
                `0px 0px 0px 1px ${mix(ACCENT, ring)}`,
                `0px 0px ${spread}px ${mix(ACCENT, near)}`,
                `0px 0px ${spread * 3}px ${mix(ACCENT_END, far)}`,
            ].join(', '),
        };
    }, {});

const NEON: ThemedTokens = {
    light: {
        ...RESET,
        ...LIGHT_SURFACE,
        ...TEXT.light,
        ...getTints(14),
        ...getNeonElevations(44, 22, 18),
        'bg-subtle-raised-default': 'rgba(255, 255, 255, 0.88)',
        'bg-subtle-overlay-default': 'rgba(255, 255, 255, 0.92)',
        'border-subtle-surface-default': mix(ACCENT, 28),
        'bg-subtle-track-default': mix(ACCENT, 12),
        'backdrop-filter': 'blur(12px)',
        'bg-subtle-primary-default': 'rgba(255, 255, 255, 0.9)',
        'bg-subtle-primary-hover': mix(ACCENT, 10),
        'bg-subtle-secondary-default': mix(ACCENT, 7),
        'solid-glow': '18px',
        'solid-glow-strength': '64%',
    },
    dark: {
        ...RESET,
        ...DARK_SURFACE,
        ...TEXT.dark,
        ...getTints(24),
        ...getNeonElevations(72, 34, 24),
        'bg-subtle-raised-default': getNight(80),
        'bg-subtle-overlay-default': getNight(88),
        'bg-subtle-control-default': mix(ACCENT, 36),
        'border-subtle-surface-default': mix(ACCENT, 48),
        'bg-subtle-track-default': mix(ACCENT, 20),
        'backdrop-filter': 'blur(12px)',
        'bg-subtle-primary-default': getNight(80),
        'bg-subtle-primary-hover': mix(ACCENT, 20),
        'bg-subtle-secondary-default': mix(ACCENT, 14),
        'alpha-solid': '28%',
        'solid-ring': '1.5px',
        'solid-glow': '20px',
        'solid-glow-strength': '72%',
        'solid-text-glow': '10px',
    },
};

const LOOK_TOKENS: Record<LookName, ThemedTokens> = {
    solid: { light: RESET, dark: RESET },
    glass: GLASS,
    'liquid-glass': LIQUID_GLASS,
    neon: NEON,
};

const toRule = (selectors: string[], tokens: Tokens) =>
    `${selectors.join(', ')} { ${Object.keys(tokens)
        .map((name) => `--${name}: ${tokens[name]};`)
        .join(' ')} }`;

const getSelectors = (theme: string) => [`${theme} &`, `${theme}&`];

const LIGHT_CLASS = '.grauity-theme-light';
const DARK_CLASS = '.grauity-theme-dark';

const getThemedRules = ({ light, dark }: ThemedTokens) =>
    [
        toRule(['&', ...getSelectors(LIGHT_CLASS)], light),
        toRule([...getSelectors(DARK_CLASS), ...getSelectors('.dark')], dark),
        toRule(getSelectors(`${DARK_CLASS} ${LIGHT_CLASS}`), light),
    ].join('\n');

const getOpaqueTokens = (surface: Tokens): Tokens => ({
    ...surface,
    'backdrop-filter': 'none',
    'bg-subtle-primary-default': 'var(--bg-subtle-raised-default)',
    'bg-subtle-primary-hover': 'var(--bg-subtle-sunken-default)',
    'bg-subtle-secondary-default': 'var(--bg-subtle-sunken-default)',
});

const OPAQUE: ThemedTokens = {
    light: getOpaqueTokens(LIGHT_SURFACE),
    dark: getOpaqueTokens(DARK_SURFACE),
};

const OPAQUE_CONDITIONS = [
    media.reducedTransparency,
    media.moreContrast,
    '@supports not (backdrop-filter: blur(1px))',
];

const withLens = (tokens: Tokens): Tokens => ({
    ...tokens,
    'backdrop-filter': `blur(2px) ${getLensFilter(
        LENS_STRENGTH
    )} blur(1px) saturate(1.7)`,
});

const buildNamedLook = (name: LookName, canRefract: boolean) => {
    const { light, dark } = LOOK_TOKENS[name];
    if (name === 'solid') {
        return getThemedRules({ light, dark });
    }
    const hasLens = canRefract && name === 'liquid-glass';
    return `${getThemedRules(
        hasLens
            ? { light: withLens(light), dark: withLens(dark) }
            : { light, dark }
    )}
${OPAQUE_CONDITIONS.map(
        (condition) => `${condition} {
${getThemedRules(OPAQUE)}
}`
    ).join('\n')}`;
};

const toTokens = (overrides: TokenOverrides = {}): Tokens =>
    Object.keys(overrides).reduce(
        (tokens, name) => ({
            ...tokens,
            [name.replace(/^--/, '')]: String(
                overrides[name as keyof TokenOverrides]
            ),
        }),
        {}
    );

const buildCustomLook = (
    { base = 'solid', light, dark }: CustomLook,
    canRefract: boolean
) => `${buildNamedLook(base, canRefract)}
${getThemedRules({ light: toTokens(light), dark: toTokens(dark) })}`;

const namedCss = new Map<string, string>();
const customCss = new WeakMap<CustomLook, Map<boolean, string>>();

const getCached = <Key>(
    cache: Map<Key, string>,
    key: Key,
    build: () => string
) => {
    if (!cache.has(key)) {
        cache.set(key, build());
    }
    return cache.get(key);
};

export const getLookCss = (look: Look, canRefract = false) => {
    if (typeof look === 'string') {
        return getCached(namedCss, `${look}-${canRefract}`, () =>
            buildNamedLook(look, canRefract)
        );
    }
    if (!customCss.has(look)) {
        customCss.set(look, new Map());
    }
    return getCached(customCss.get(look), canRefract, () =>
        buildCustomLook(look, canRefract)
    );
};

export const getLookName = (look: Look) =>
    typeof look === 'string' ? look : look.name;

export const getBaseLook = (look: Look): LookName =>
    typeof look === 'string' ? look : look.base ?? 'solid';
