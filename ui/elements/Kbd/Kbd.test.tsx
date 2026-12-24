import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Kbd from './Kbd';

const setPlatform = (platform: string) => {
    Object.defineProperty(window.navigator, 'platform', {
        value: platform,
        configurable: true,
    });
};

const getCaps = (container: HTMLElement) =>
    Array.from(container.querySelectorAll('kbd kbd')).map(
        (cap) => cap.textContent
    );

describe('Kbd', () => {
    const originalPlatform = window.navigator.platform;

    afterEach(() => setPlatform(originalPlatform));

    it('shows one key from its children', () => {
        const { container } = render(<Kbd>k</Kbd>);
        expect(getCaps(container)).toEqual(['K']);
    });

    it('shows Ctrl for mod on other devices', () => {
        setPlatform('Win32');
        const { container } = render(<Kbd keys={['mod', 'K']} />);
        expect(getCaps(container)).toEqual(['Ctrl', 'K']);
        expect(screen.getByText('Control K')).toBeInTheDocument();
    });

    it('shows the Command sign for mod on Apple devices', () => {
        setPlatform('MacIntel');
        const { container } = render(<Kbd keys={['mod', 'K']} />);
        expect(container.querySelectorAll('svg')).toHaveLength(1);
        expect(screen.getByText('Command K')).toBeInTheDocument();
    });

    it('keeps the platform that the caller sets', () => {
        setPlatform('MacIntel');
        render(<Kbd platform="other" keys={['mod', 'alt', 'shift', 'K']} />);
        expect(screen.getByText('Control Alt Shift K')).toBeInTheDocument();
    });

    it('hides the caps from screen readers', () => {
        const { container } = render(<Kbd keys={['G', 'T']} />);
        container
            .querySelectorAll('kbd kbd')
            .forEach((cap) =>
                expect(cap).toHaveAttribute('aria-hidden', 'true')
            );
    });

    it('speaks a separator that is a word and skips a sign', () => {
        render(<Kbd keys={['G', 'T']} separator="then" />);
        render(<Kbd platform="other" keys={['ctrl', 'T']} separator="+" />);
        expect(screen.getByText('G then T')).toBeInTheDocument();
        expect(screen.getByText('Control T')).toBeInTheDocument();
        expect(screen.getByText('+')).toHaveAttribute('aria-hidden', 'true');
    });

    it('takes other labels and an own name', () => {
        const { container, rerender } = render(
            <Kbd
                keys={['ctrl', 'K']}
                keyLabels={{ ctrl: { symbol: 'Strg', word: 'Steuerung' } }}
            />
        );
        expect(getCaps(container)).toEqual(['Strg', 'K']);
        expect(screen.getByText('Steuerung K')).toBeInTheDocument();
        rerender(<Kbd keys={['ctrl', 'K']} ariaLabel="Open search" />);
        expect(screen.getByText('Open search')).toBeInTheDocument();
    });

    it('accepts an element as its content', () => {
        render(
            <Kbd ariaLabel="Mouse">
                <span data-testid="glyph" />
            </Kbd>
        );
        expect(screen.getByTestId('glyph')).toBeInTheDocument();
        expect(screen.getByText('Mouse')).toBeInTheDocument();
    });

    it('gives ref, className and DOM props to the root', () => {
        const ref = React.createRef<HTMLElement>();
        render(<Kbd ref={ref} className="own" id="key" keys={['K']} />);
        expect(ref.current.tagName).toBe('KBD');
        expect(ref.current).toHaveClass('own');
        expect(ref.current).toHaveAttribute('id', 'key');
    });

    it('renders on the server without a device guess', () => {
        setPlatform('MacIntel');
        expect(renderToString(<Kbd keys={['mod', 'K']} />)).toContain('Ctrl');
    });
    it('shows the keys that the person holds', () => {
        const { container } = render(
            <Kbd platform="other" keys={['mod', 'K']} isListening />
        );
        const getPressed = () =>
            Array.from(container.querySelectorAll('[data-pressed]')).map(
                (cap) => cap.textContent
            );
        fireEvent.keyDown(window, { key: 'Control' });
        expect(getPressed()).toEqual(['Ctrl']);
        fireEvent.keyDown(window, { key: 'k' });
        fireEvent.keyDown(window, { key: 'x' });
        expect(getPressed()).toEqual(['Ctrl', 'K']);
        fireEvent.keyUp(window, { key: 'Control' });
        expect(getPressed()).toEqual(['K']);
        fireEvent.blur(window);
        expect(getPressed()).toEqual([]);
    });

    it('does not listen by default', () => {
        const { container } = render(<Kbd keys={['K']} />);
        fireEvent.keyDown(window, { key: 'k' });
        expect(container.querySelector('[data-pressed]')).toBeNull();
    });
});
