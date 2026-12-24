import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import Typography from './Typography';

describe('Typography', () => {
    it('applies custom class name', () => {
        render(
            <Typography variant="paragraph-md-p1" className="custom-class">
                Text
            </Typography>
        );
        const text = screen.getByText('Text');
        expect(text).toHaveClass('custom-class');
    });
    it('renders title attribute when provided', () => {
        render(
            <Typography variant="paragraph-md-p1" title="Hello tooltip">
                Text
            </Typography>
        );
        expect(screen.getByText('Text')).toHaveAttribute(
            'title',
            'Hello tooltip'
        );
    });
    it('does not render title attribute when omitted', () => {
        render(<Typography variant="paragraph-md-p1">Text</Typography>);
        expect(screen.getByText('Text')).not.toHaveAttribute('title');
    });

    it('uses auto as mapping for a heading variant', () => {
        render(
            <Typography variant="heading-sb-h2" as="auto">
                Heading
            </Typography>
        );
        expect(screen.getByText('Heading').tagName).toBe('H2');
    });

    it('respects explicit as override', () => {
        render(
            <Typography variant="heading-sb-h2" as="p">
                Heading
            </Typography>
        );
        expect(screen.getByText('Heading').tagName).toBe('P');
    });

    it('forwards the ref to the rendered element', () => {
        const ref = React.createRef<HTMLElement>();
        render(
            <Typography variant="heading-sb-h2" ref={ref}>
                Heading
            </Typography>
        );
        expect(ref.current).toBe(screen.getByText('Heading'));
        expect(ref.current.tagName).toBe('H2');
    });

    it('passes id, style, aria, data and events to the element', () => {
        const handleClick = jest.fn();
        render(
            <Typography
                variant="paragraph-md-p1"
                id="summary"
                style={{ marginTop: '8px' }}
                aria-live="polite"
                data-track="summary"
                role="note"
                onClick={handleClick}
            >
                Text
            </Typography>
        );
        const text = screen.getByRole('note');
        expect(text).toHaveAttribute('id', 'summary');
        expect(text).toHaveStyle('margin-top: 8px');
        expect(text).toHaveAttribute('aria-live', 'polite');
        expect(text).toHaveAttribute('data-track', 'summary');
        fireEvent.click(text);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('clamps the text to the given number of lines', () => {
        render(
            <Typography variant="paragraph-md-p1" lines={2}>
                Text
            </Typography>
        );
        const text = screen.getByText('Text');
        const rule = Array.from(document.querySelectorAll('style'))
            .map((style) => style.textContent)
            .join('')
            .split('}')
            .find((css) =>
                css.includes(`.${text.className.trim().split(' ').pop()}{`)
            );
        expect(rule).toContain('-webkit-line-clamp:2;');
        expect(text).toHaveStyle('overflow: hidden');
    });

    it.each([undefined, 0])('does not clamp with lines=%s', (lines) => {
        render(
            <Typography variant="paragraph-md-p1" lines={lines}>
                Text
            </Typography>
        );
        const text = screen.getByText('Text');
        expect(text).toHaveStyle('display: block');
        expect(text).not.toHaveStyle('overflow: hidden');
    });

    it('does not pass its own props to the DOM', () => {
        render(
            <Typography
                variant="paragraph-md-p1"
                lines={2}
                textAlign="center"
                fontSize="12px"
            >
                Text
            </Typography>
        );
        expect(screen.getByText('Text').getAttributeNames()).toEqual(['class']);
    });

    it('keeps props that an element does not know away from the DOM', () => {
        const onError = jest.spyOn(console, 'error').mockImplementation();
        const props = { whiteSpace: 'nowrap', id: 'title', role: 'note' };
        render(
            <Typography variant="paragraph-md-p1" {...props}>
                Text
            </Typography>
        );
        expect(screen.getByRole('note')).toHaveAttribute('id', 'title');
        expect(onError).not.toHaveBeenCalled();
        onError.mockRestore();
    });

    it('gives all props to a component in as', () => {
        const Link = ({
            linkTo,
            children,
        }: {
            linkTo?: string;
            children?: React.ReactNode;
        }) => <a href={linkTo}>{children}</a>;
        const props = { linkTo: '/home' };
        render(
            <Typography variant="paragraph-md-p1" as={Link} {...props}>
                Home
            </Typography>
        );
        expect(screen.getByRole('link')).toHaveAttribute('href', '/home');
    });
});
