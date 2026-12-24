import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';

import { MORPH_ICONS } from './constants';
import MorphIcon from './MorphIcon';
import { MorphIconName } from './types';

const NAMES = Object.keys(MORPH_ICONS) as MorphIconName[];

describe('MorphIcon', () => {
    it.each(NAMES)('draws %p with three lines', (name) => {
        const { container } = render(<MorphIcon name={name} />);
        const lines = Array.from(container.querySelectorAll('line'));
        expect(lines).toHaveLength(3);
        lines.forEach((line) =>
            expect(line.getAttribute('style')).not.toMatch(/NaN|undefined/)
        );
    });

    it('keeps the same lines when the name changes', () => {
        const { container, rerender } = render(<MorphIcon name="menu" />);
        const before = Array.from(container.querySelectorAll('line'));
        const style = before[0].getAttribute('style');
        rerender(<MorphIcon name="close" />);
        const after = Array.from(container.querySelectorAll('line'));
        expect(after).toEqual(before);
        expect(after[0]).toBe(before[0]);
        expect(after[0].getAttribute('style')).not.toBe(style);
        expect(container.firstChild).toHaveAttribute('data-icon', 'close');
    });

    it('is hidden from a screen reader unless it has a name', () => {
        const { container, rerender } = render(<MorphIcon name="plus" />);
        expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
        rerender(<MorphIcon name="plus" ariaLabel="Add" size={32} />);
        const icon = screen.getByRole('img', { name: 'Add' });
        expect(icon).toHaveAttribute('width', '32');
        expect(icon).not.toHaveAttribute('aria-hidden');
    });

    it('has no morph time when the motion tokens are zero', () => {
        render(<MorphIcon name="menu" duration={240} />);
        const css = Array.from(
            document.querySelectorAll('style'),
            (style) => style.textContent
        )
            .join('')
            .replace(/\s+/g, '');
        expect(css).toContain(
            'transition-duration:min(240ms,calc(var(--motion-duration-3200ms,3200ms)*1000))'
        );
    });
});
