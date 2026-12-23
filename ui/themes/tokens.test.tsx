import '@testing-library/jest-dom';

import { act, render } from '@testing-library/react';
import fg from 'fast-glob';
import { readFileSync } from 'fs';
import { join } from 'path';
import React from 'react';

import {
    BREAKPOINTS,
    media,
    MOTION_DURATIONS,
    MOTION_EASINGS,
} from '../foundations';
import { buildTailwindThemeCss, buildTokensCss } from './buildTokenCss';
import DARK from './darkThemeConstants';
import LIGHT from './lightThemeConstants';
import { ThemeWrapper } from './ThemeContext';

const ROOT = join(__dirname, '..', '..');
const css = buildTokensCss({ light: LIGHT, dark: DARK });
const getValue = (name: string) =>
    css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1];

describe('design tokens', () => {
    it('has no component that uses a token name that does not exist', () => {
        const files = fg.sync('ui/**/*.{ts,tsx}', {
            cwd: ROOT,
            ignore: ['**/*.test.*', 'ui/themes/**'],
        });
        const sources = files.map((file) =>
            readFileSync(join(ROOT, file), 'utf8')
        );
        const defined = new Set(
            [css, ...sources].flatMap((text) =>
                Array.from(
                    text.matchAll(/--([\w-]+)['"]?\]?\s*:/g),
                    (match) => match[1]
                )
            )
        );
        const missing = files.flatMap((file, index) =>
            Array.from(
                sources[index].matchAll(/var\(\s*--([\w-]+)\s*[,)]/g),
                (match) => match[1]
            )
                .filter((name) => !defined.has(name))
                .map((name) => `${file}: ${name}`)
        );
        expect(missing).toEqual([]);
    });

    it('keeps the CSS and the JavaScript motion values equal', () => {
        Object.entries(MOTION_DURATIONS).forEach(([name, value]) => {
            expect(getValue(`motion-duration-${name}`)).toBe(`${value}ms`);
        });
        Object.entries(MOTION_EASINGS).forEach(([name, value]) => {
            expect(getValue(`motion-ease-${name}`)).toBe(
                `cubic-bezier(${value.join(', ')})`
            );
        });
    });

    it('stops movement when the user asks for less motion', () => {
        const [, reduced] = css.split(
            '@media (prefers-reduced-motion: reduce)'
        );
        expect(reduced).toContain('--motion-press-scale: 1;');
        expect(reduced).toContain('--motion-distance-8px: 0px;');
    });

    it('gives each theme its own elevation', () => {
        const [light, dark] = css.split('.grauity-theme-dark');
        expect(light).toContain(
            `--elevation-dialog: ${LIGHT.elevation.dialog};`
        );
        expect(dark).toContain(`--elevation-dialog: ${DARK.elevation.dialog};`);
        expect(LIGHT.elevation.dialog).not.toBe(DARK.elevation.dialog);
    });

    it('tells native controls which theme is active', () => {
        const [light, dark] = css.split('.grauity-theme-dark');
        expect(light).toContain('--color-scheme: light;');
        expect(dark).toContain('--color-scheme: dark;');
    });

    it('exports easing and shadow utilities for Tailwind', () => {
        const tailwind = buildTailwindThemeCss();
        expect(tailwind).toContain('--ease-enter: cubic-bezier(');
        expect(tailwind).toContain('--shadow-raised: var(--elevation-raised,');
    });

    it('builds media queries that do not overlap', () => {
        expect(media.upTo('mobile')).toContain(
            `(max-width: ${BREAKPOINTS.mobile}px)`
        );
        expect(media.above('mobile')).toContain(
            `(min-width: ${BREAKPOINTS.mobile + 1}px)`
        );
    });
});

describe('ThemeWrapper', () => {
    const originalMatchMedia = window.matchMedia;

    afterEach(() => {
        window.matchMedia = originalMatchMedia;
    });

    it('follows the system theme and removes its listener on unmount', () => {
        const listeners = new Set<(event: { matches: boolean }) => void>();
        window.matchMedia = jest.fn(
            () =>
                ({
                    matches: false,
                    addEventListener: (_: string, fn: any) => listeners.add(fn),
                    removeEventListener: (_: string, fn: any) =>
                        listeners.delete(fn),
                } as unknown as MediaQueryList)
        );
        const { unmount } = render(
            <ThemeWrapper usePreferredColorScheme>Content</ThemeWrapper>
        );
        expect(document.body).toHaveClass('grauity-theme-light');
        act(() => listeners.forEach((fn) => fn({ matches: true })));
        expect(document.body).toHaveClass('grauity-theme-dark');
        unmount();
        expect(listeners.size).toBe(0);
    });
});
