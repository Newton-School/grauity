import classnames from 'classnames';
import React from 'react';

import { constantGlobalStyle } from '../themes/constantGlobalStyle';
import {
    CALM_LOOPS,
    CORNER_SHAPES,
    DENSITY_SCALES,
    RADIUS_SCALES,
} from './constants';
import {
    CornerStyle,
    Density,
    MotionPreference,
    RadiusScale,
    TokenOverrides,
} from './types';

type Tokens = Record<string, string>;

const getTokenNames = (prefix: string) =>
    Array.from(
        new Set(
            constantGlobalStyle.match(
                new RegExp(`--${prefix}[\\w-]+(?=:)`, 'g')
            )
        )
    );

const toEntries = (
    names: string[],
    getValue: (name: string) => string | undefined
) =>
    names.reduce<Tokens>((tokens, name) => {
        const value = getValue(name);
        return value === undefined ? tokens : { ...tokens, [name]: value };
    }, {});

const getPixels = (name: string) => {
    const match = name.match(/-(\d+)px$/);
    return match ? Number(match[1]) : undefined;
};

export const scaleSpacing = (pixels: number, scale: number) =>
    pixels <= 2 ? pixels : Math.round((pixels * scale) / 2) * 2;

export const getDensityTokens = (density: Density): Tokens =>
    density === 'comfortable'
        ? {}
        : toEntries(getTokenNames('spacing-'), (name) => {
            const pixels = getPixels(name);
            return pixels === undefined
                ? undefined
                : `${scaleSpacing(pixels, DENSITY_SCALES[density])}px`;
        });

export const getRadiusTokens = (radius: RadiusScale): Tokens =>
    radius === 'medium'
        ? {}
        : {
            '--corner-radius-scale': String(RADIUS_SCALES[radius]),
            ...toEntries(getTokenNames('corner-radius-'), (name) => {
                const pixels = getPixels(name);
                return pixels === undefined
                    ? undefined
                    : `${Math.round(pixels * RADIUS_SCALES[radius])}px`;
            }),
        };

const getCornerTokens = (corners: CornerStyle): Tokens =>
    corners === 'round' ? {} : { '--corner-shape': CORNER_SHAPES[corners] };

export const getMotionTokens = (motion: MotionPreference): Tokens =>
    motion === 'system'
        ? {}
        : toEntries(getTokenNames('motion-'), (name) => {
            if (/-(ease|spring|pulse|breathe)\b/.test(name)) {
                return undefined;
            }
            if (name in CALM_LOOPS) {
                return CALM_LOOPS[name];
            }
            if (name.endsWith('-scale')) {
                return '1';
            }
            if (name.includes('-distance-')) {
                return '0px';
            }
            return name.includes('-duration-') ? '0ms' : '0ms linear';
        });

interface TokenOptions {
    density?: Density;
    cornerRadius?: RadiusScale;
    cornerShape?: CornerStyle;
    motion?: MotionPreference;
    tokens?: TokenOverrides;
}

export const getConfigTokens = ({
    density,
    cornerRadius,
    cornerShape,
    motion,
    tokens,
}: TokenOptions): React.CSSProperties => ({
    ...(density && getDensityTokens(density)),
    ...(cornerRadius && getRadiusTokens(cornerRadius)),
    ...(cornerShape && getCornerTokens(cornerShape)),
    ...(motion && getMotionTokens(motion)),
    ...(tokens as React.CSSProperties),
});

type Props = Record<string, any>;

const mergeClassNames = (first: Props = {}, second: Props = {}) =>
    Array.from(
        new Set([...Object.keys(first), ...Object.keys(second)])
    ).reduce<Props>(
        (merged, slot) => ({
            ...merged,
            [slot]: classnames(first[slot], second[slot]),
        }),
        {}
    );

const mergeStyles = (first: Props = {}, second: Props = {}) =>
    Object.keys(second).reduce<Props>(
        (merged, slot) => ({
            ...merged,
            [slot]: { ...first[slot], ...second[slot] },
        }),
        { ...first }
    );

const MERGERS: Record<string, (first: any, second: any) => any> = {
    className: (first, second) => classnames(first, second),
    classNames: mergeClassNames,
    style: (first, second) => ({ ...first, ...second }),
    styles: mergeStyles,
    labels: (first, second) => ({ ...first, ...second }),
};

export const mergeProps = <P extends Props>(defaults: Props, props: P): P =>
    Object.keys(props).reduce<Props>(
        (merged, key) => {
            if (props[key] === undefined) {
                return merged;
            }
            const merge = MERGERS[key];
            return {
                ...merged,
                [key]:
                    merge && defaults[key]
                        ? merge(defaults[key], props[key])
                        : props[key],
            };
        },
        { ...defaults }
    ) as P;

const isSameObject = (first: Props, second: Props) => {
    const keys = Object.keys(first);
    return (
        keys.length === Object.keys(second).length &&
        keys.every((key) => Object.is(first[key], second[key]))
    );
};

export const isSameSlots = (first?: Props, second?: Props) => {
    if (first === second) {
        return true;
    }
    if (!first || !second) {
        return false;
    }
    const slots = Object.keys(first);
    return (
        slots.length === Object.keys(second).length &&
        slots.every((slot) => {
            const [a, b] = [first[slot], second[slot]];
            return (
                a === b ||
                (typeof a === 'object' &&
                    typeof b === 'object' &&
                    !!a &&
                    !!b &&
                    isSameObject(a, b))
            );
        })
    );
};

export const toKebabCase = (text: string) =>
    text.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
