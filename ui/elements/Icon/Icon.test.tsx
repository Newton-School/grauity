import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { grauityIconName } from '../../core';
import Icon from './Icon';
import IconSlot from './IconSlot';
import { getIconAnimation } from './utils';

describe('Icon', () => {
    let warn: jest.SpyInstance;

    beforeEach(() => {
        warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => {
        warn.mockRestore();
    });

    it('renders the glyph class, the name and the default size', () => {
        render(<Icon name="bell" />);
        const icon = screen.getByTestId('testid-icon');
        expect(icon.tagName).toBe('I');
        expect(icon).toHaveClass('grauity-icon', 'grauity-icon-bell');
        expect(icon).toHaveAttribute('name', 'bell');
        expect(icon).toHaveAttribute('aria-hidden', 'true');
        expect(icon).toHaveStyle('font-size: 24px');
        expect(warn).not.toHaveBeenCalled();
    });

    it('forwards the ref', () => {
        const ref = React.createRef<HTMLElement>();
        render(<Icon name="bell" ref={ref} />);
        expect(ref.current).toBe(screen.getByTestId('testid-icon'));
    });

    it('passes the remaining props to the element', () => {
        const handleMouseEnter = jest.fn();
        render(
            <Icon
                name="bell"
                id="alerts"
                title="Alerts"
                data-track="alerts"
                aria-describedby="hint"
                tabIndex={0}
                onMouseEnter={handleMouseEnter}
            />
        );
        const icon = screen.getByTestId('testid-icon');
        expect(icon).toHaveAttribute('id', 'alerts');
        expect(icon).toHaveAttribute('title', 'Alerts');
        expect(icon).toHaveAttribute('data-track', 'alerts');
        expect(icon).toHaveAttribute('aria-describedby', 'hint');
        expect(icon).toHaveAttribute('tabindex', '0');
        fireEvent.mouseEnter(icon);
        expect(handleMouseEnter).toHaveBeenCalledTimes(1);
    });

    it('does not pass its own props to the DOM', () => {
        const error = jest.spyOn(console, 'error').mockImplementation(() => {});
        render(
            <Icon
                name="bell"
                bordered
                circular
                fitted
                inverted
                link
                loading
                flipped="horizontally"
                rotated="clockwise"
                ariaLabel="Alerts"
            />
        );
        const icon = screen.getByTestId('testid-icon');
        expect(icon.getAttributeNames().sort()).toEqual([
            'aria-hidden',
            'aria-label',
            'class',
            'data-testid',
            'name',
        ]);
        expect(icon).toHaveClass(
            'bordered',
            'circular',
            'fitted',
            'inverted',
            'link',
            'loading',
            'horizontally-flipped',
            'clockwise-rotated'
        );
        expect(error).not.toHaveBeenCalled();
        error.mockRestore();
    });

    it('calls onClick once, and never when it is disabled', () => {
        const handleClick = jest.fn();
        const { rerender } = render(<Icon name="bell" onClick={handleClick} />);
        fireEvent.click(screen.getByTestId('testid-icon'));
        expect(handleClick).toHaveBeenCalledTimes(1);
        rerender(<Icon name="bell" disabled onClick={handleClick} />);
        fireEvent.click(screen.getByTestId('testid-icon'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('warns once for each unknown icon name', () => {
        const unknown = 'not-an-icon' as grauityIconName;
        const { rerender } = render(<Icon name={unknown} />);
        rerender(<Icon name={unknown} size="16" />);
        render(<Icon name={unknown} />);
        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalledWith(
            expect.stringContaining('"not-an-icon"')
        );
        render(<Icon name={'also-unknown' as grauityIconName} />);
        expect(warn).toHaveBeenCalledTimes(2);
    });

    it('does not warn in production', () => {
        const environment = process.env.NODE_ENV;
        Object.assign(process.env, { NODE_ENV: 'production' });
        render(<Icon name={'production-unknown' as grauityIconName} />);
        Object.assign(process.env, { NODE_ENV: environment });
        expect(warn).not.toHaveBeenCalled();
    });

    it('renders on the server', () => {
        expect(renderToString(<Icon name="bell" />)).toContain(
            'grauity-icon-bell'
        );
    });

    it('puts a soft fill behind the lines with the duotone variant', () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation();
        const { container, rerender } = render(
            <Icon name="heart" variant="duotone" animation="auto" />
        );
        expect(
            container.querySelector('.grauity-icon-heart-filled')
        ).toBeInTheDocument();
        rerender(<Icon name="heart-filled" variant="duotone" />);
        expect(container.querySelectorAll('i, span')).toHaveLength(1);
        rerender(<Icon name="heart" />);
        expect(
            container.querySelector('.grauity-icon-heart-filled')
        ).toBeNull();
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
    });

    it.each([
        ['arrow-right', 'nudge-right'],
        ['chevron-left', 'nudge-left'],
        ['download', 'nudge-down'],
        ['gear', 'turn'],
        ['bell', 'swing'],
        ['bin', 'shake'],
        ['heart', 'beat'],
        ['folder', 'pop'],
    ])('moves %p with %p', (name, movement) => {
        expect(getIconAnimation('auto', name)).toBe(movement);
        expect(getIconAnimation('swing', name)).toBe('swing');
        expect(getIconAnimation(undefined, name)).toBeNull();
    });

    it('draws a mark for the check, the cross and the minus', () => {
        const { container, rerender } = render(
            <IconSlot icon="check" isDrawn />
        );
        expect(
            container.querySelector('[data-mark="check"]')
        ).toBeInTheDocument();
        rerender(<IconSlot icon="star" isDrawn />);
        expect(container.querySelector('[data-mark]')).toBeNull();
        expect(
            container.querySelector('.grauity-icon-star')
        ).toBeInTheDocument();
        rerender(<IconSlot icon={null} isDrawn />);
        expect(container).toBeEmptyDOMElement();
    });
});
