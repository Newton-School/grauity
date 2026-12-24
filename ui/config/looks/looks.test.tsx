import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Button from '../../elements/Button';
import Card from '../../elements/Card';
import Modal from '../../elements/Modal';
import ThemeScope from '../../elements/ThemeScope';
import { buildThemeVariables } from '../../themes/buildTokenCss';
import LIGHT_THEME_CONFIG from '../../themes/lightThemeConstants';
import { ConfigProvider } from '..';
import { getLookCss } from './lookTokens';

const LOOKS = ['solid', 'glass', 'liquid-glass', 'neon'] as const;

const getRule = (css: string, theme = 'light') =>
    css
        .split('}')
        .find((rule) =>
            rule.split('{')[0].includes(`.grauity-theme-${theme} &`)
        );

describe('looks', () => {
    it('sets the look for everything inside the provider', () => {
        render(
            <ConfigProvider look="glass">
                <Button>Save</Button>
            </ConfigProvider>
        );
        expect(
            screen.getByRole('button').closest('[data-look="glass"]')
        ).toBeInTheDocument();
    });

    it('sets the look of one component and keeps the attribute off the DOM', () => {
        render(
            <>
                <Card look="neon">One</Card>
                <Button look="glass">Two</Button>
                <Button>Three</Button>
            </>
        );
        const one = screen.getByText('One');
        const two = screen.getByRole('button', { name: 'Two' });
        const three = screen.getByRole('button', { name: 'Three' });

        expect(one.closest('[data-look="neon"]')).toBeInTheDocument();
        expect(two.closest('[data-look="glass"]')).toBeInTheDocument();
        expect(three.closest('[data-look]')).toBeNull();
        expect(one).not.toHaveAttribute('look');
        expect(two).not.toHaveAttribute('look');
    });

    it('lets an inner look replace an outer look', () => {
        render(
            <ConfigProvider look="neon">
                <Card look="solid">Plain</Card>
            </ConfigProvider>
        );
        expect(
            screen.getByText('Plain').closest('[data-look]')
        ).toHaveAttribute('data-look', 'solid');
    });

    it('takes the look from the defaults of a component', () => {
        render(
            <ConfigProvider components={{ NSCard: { look: 'glass' } }}>
                <Card>Card</Card>
            </ConfigProvider>
        );
        expect(
            screen.getByText('Card').closest('[data-look="glass"]')
        ).toBeInTheDocument();
    });

    it('keeps the look inside a portal', () => {
        render(
            <ConfigProvider look="liquid-glass">
                <Modal isOpen hideOnClickAway title="Rename" />
            </ConfigProvider>
        );
        expect(
            screen.getByRole('dialog').closest('[data-look="liquid-glass"]')
        ).toBeInTheDocument();
    });

    it('renders on the server', () => {
        expect(
            renderToString(
                <ConfigProvider look="neon">
                    <Card>Card</Card>
                </ConfigProvider>
            )
        ).toContain('data-look="neon"');
    });

    it.each(LOOKS)('writes both themes for %s', (look) => {
        const css = getLookCss(look);
        const light = getRule(css);
        const dark = getRule(css, 'dark');

        [light, dark].forEach((rule) => {
            expect(rule).toContain('--solid-glow:');
            expect(rule).not.toContain('undefined');
        });
        if (look !== 'solid') {
            expect(light).toContain('--bg-subtle-raised-default:');
            expect(dark).toContain('--elevation-card:');
            expect(light).not.toBe(dark);
        }
    });

    it('restores every changed value in solid', () => {
        const getNames = (rule: string) =>
            Array.from(rule.matchAll(/--([\w-]+):/g), ([, name]) => name);
        const restored = new Set([
            ...getNames(buildThemeVariables(LIGHT_THEME_CONFIG)),
            ...getNames(getRule(getLookCss('solid'))),
        ]);
        LOOKS.forEach((look) => {
            const names = getNames(getRule(getLookCss(look)));
            expect(names.filter((name) => !restored.has(name))).toEqual([]);
        });

        render(
            <ThemeScope applyTheme="dark">
                <ConfigProvider look="neon">
                    <Card look="solid">Plain</Card>
                </ConfigProvider>
            </ThemeScope>
        );
        expect(screen.getByText('Plain').closest('[data-look]')).toHaveClass(
            'grauity-theme-dark'
        );
    });

    it('takes a look of your own on top of a built-in look', () => {
        const paper = {
            name: 'paper',
            base: 'glass' as const,
            light: { '--bg-subtle-raised-default': '#fffaf0' },
            dark: { '--bg-subtle-raised-default': '#201c14' },
        };
        render(<Card look={paper}>Paper</Card>);
        expect(
            screen.getByText('Paper').closest('[data-look="paper"]')
        ).toBeInTheDocument();
        const css = getLookCss(paper);
        expect(css).toContain('--bg-subtle-raised-default: #fffaf0;');
        expect(css).toContain('--bg-subtle-raised-default: #201c14;');
        expect(css).toContain(getLookCss('glass'));
        expect(getLookCss(paper)).toBe(css);
    });

    it('writes the styles of a look once for many components', () => {
        const countRules = () =>
            Array.from(document.styleSheets).reduce(
                (sum, sheet) => sum + sheet.cssRules.length,
                0
            );
        const { rerender } = render(<Card look="glass">1</Card>);
        const before = countRules();
        rerender(
            <>
                {Array.from({ length: 30 }, (_, index) => (
                    <Card key={index} look="glass">
                        {index}
                    </Card>
                ))}
            </>
        );
        expect(countRules()).toBe(before);
        expect(getLookCss('glass')).toBe(getLookCss('glass'));
    });

    it.each(['glass', 'liquid-glass', 'neon'] as const)(
        'gives stronger text colours to %s',
        (look) => {
            const css = getLookCss(look);
            expect(css).toContain(
                '--text-emphasis-brand-default: var(--brand-700, #004599)'
            );
            expect(css).toContain(
                '--text-emphasis-brand-default: var(--brand-200, #94c4ff)'
            );
        }
    );

    it('refracts only when the browser can do it', () => {
        expect(getLookCss('liquid-glass')).not.toContain('url(');
        expect(getLookCss('liquid-glass', true)).toContain('url(');
        expect(getLookCss('glass', true)).not.toContain('url(');
    });

    it.each([
        ['less transparency', '(prefers-reduced-transparency: reduce)'],
        ['more contrast', '(prefers-contrast: more)'],
        ['no blur', 'not (backdrop-filter: blur(1px))'],
    ])('gives an opaque surface for %s', (name, condition) => {
        const [, rest] = getLookCss('glass').split(condition);
        const [fallback] = rest.split('\n}');
        expect(fallback).toContain('--bg-subtle-raised-default:');
        expect(fallback).not.toMatch(/--bg-subtle-raised-default: rgba/);
        expect(fallback).toContain('--backdrop-filter: none');
    });
});
