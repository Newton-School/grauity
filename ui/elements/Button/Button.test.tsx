import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import Button from './Button';

describe('Button', () => {
    it('renders with default props', () => {
        render(<Button>Click Me</Button>);
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent('Click Me');
    });

    it('calls onClick handler when clicked', () => {
        const handleClick = jest.fn();
        render(<Button onClick={handleClick}>Click Me</Button>);
        const button = screen.getByRole('button');
        fireEvent.click(button);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('is disabled if disabled prop is true', () => {
        const handleClick = jest.fn();
        render(
            <Button disabled onClick={handleClick}>
                Button
            </Button>
        );
        const button = screen.getByRole('button', { name: 'Button' });
        expect(button).toBeDisabled();
    });

    it('is disabled if loading prop is true', () => {
        const handleClick = jest.fn();
        render(
            <Button loading onClick={handleClick}>
                Button
            </Button>
        );
        const button = screen.getByRole('button', { name: 'Button' });
        expect(button).toBeDisabled();
    });

    it('does not call onClick handler when disabled', () => {
        const handleClick = jest.fn();
        render(
            <Button onClick={handleClick} disabled>
                Click Me
            </Button>
        );
        const button = screen.getByRole('button');
        fireEvent.click(button);
        expect(handleClick).not.toHaveBeenCalled();
    });

    it('does not call onClick handler when loading', () => {
        const handleClick = jest.fn();
        render(
            <Button onClick={handleClick} loading>
                Click Me
            </Button>
        );
        const button = screen.getByRole('button');
        fireEvent.click(button);
        expect(handleClick).not.toHaveBeenCalled();
    });

    it('shows loading icon when loading is true', () => {
        render(<Button loading>Click Me</Button>);
        const loadingIcon = screen.getByTestId('testid-icon');
        expect(loadingIcon).toBeInTheDocument();
        expect(loadingIcon).toHaveClass('grauity-icon-loading');
    });

    it('displays the correct icon', () => {
        render(<Button icon="check">Click Me</Button>);
        const icon = screen.getByTestId('testid-icon');
        expect(icon).toHaveClass('grauity-icon');
        expect(icon).toHaveClass('grauity-icon-check');
    });

    it('applies fullWidth style correctly', () => {
        render(<Button fullWidth>Click Me</Button>);
        const button = screen.getByRole('button');
        expect(button).toHaveStyle('width: 100%');
    });

    it('displays tooltip correctly', () => {
        render(<Button tooltip="Tooltip Text">Click Me</Button>);
        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('title', 'Tooltip Text');
    });

    it('applies custom class correctly', () => {
        render(<Button className="custom-class">Click Me</Button>);
        const button = screen.getByRole('button');
        expect(button).toHaveClass('custom-class');
    });

    it('renders text variant with transparent background and zero padding', () => {
        render(<Button variant="text">Text Button</Button>);
        const button = screen.getByRole('button', { name: 'Text Button' });
        expect(button).toHaveStyle('background: transparent');
        expect(button).toHaveStyle('padding: 0');
    });

    it('marks the button as busy only while it loads', () => {
        const { rerender } = render(<Button loading>Save</Button>);
        expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
        rerender(<Button>Save</Button>);
        expect(screen.getByRole('button')).not.toHaveAttribute('aria-busy');
    });

    it('keeps the native button attributes', () => {
        render(<Button>Save</Button>);
        const button = screen.getByRole('button');
        expect(button.tagName).toBe('BUTTON');
        expect(button).toHaveAttribute('type', 'button');
        expect(button).toHaveAttribute('tabindex', '0');
        expect(button).not.toHaveAttribute('aria-disabled');
    });

    it('scales on press with the motion token', () => {
        const { container, rerender } = render(<Button>Save</Button>);
        const getRules = () => {
            const className = container
                .querySelector('button')
                .className.trim()
                .split(' ')
                .pop();
            return Array.from(document.querySelectorAll('style'))
                .map((style) => style.textContent)
                .join('')
                .split('}')
                .filter((rule) => rule.includes(`.${className}`))
                .join('}');
        };
        expect(getRules()).toContain(
            'transform:scale(var(--motion-press-scale, 0.97))'
        );
        expect(getRules()).toContain(
            'outline:3px solid var(--border-subtle-brand-default)'
        );
        rerender(<Button showAnimationOnClick={false}>Save</Button>);
        expect(getRules()).not.toContain('transform:scale(');
    });

    describe('as a link', () => {
        it('renders an anchor when href is given', () => {
            const ref = React.createRef<HTMLButtonElement>();
            render(
                <Button href="/courses" icon="check" ref={ref}>
                    Courses
                </Button>
            );
            const link = screen.getByRole('link', { name: 'Courses' });
            expect(link.tagName).toBe('A');
            expect(link).toHaveAttribute('href', '/courses');
            expect(link).toHaveAttribute('tabindex', '0');
            expect(link).not.toHaveAttribute('type');
            expect(link).not.toHaveAttribute('rel');
            expect(link).not.toHaveAttribute('disabled');
            expect(ref.current).toBe(link);
        });

        it('adds a safe rel for a new tab and lets the caller change it', () => {
            const { rerender } = render(
                <Button href="/courses" target="_blank">
                    Courses
                </Button>
            );
            expect(screen.getByRole('link')).toHaveAttribute(
                'rel',
                'noopener noreferrer'
            );
            rerender(
                <Button href="/courses" target="_blank" rel="nofollow">
                    Courses
                </Button>
            );
            expect(screen.getByRole('link')).toHaveAttribute('rel', 'nofollow');
        });

        it('calls onClick once and does not prevent the navigation', () => {
            const handleClick = jest.fn((event) => event.persist());
            render(
                <Button href="#courses" onClick={handleClick}>
                    Courses
                </Button>
            );
            const wasNotPrevented = fireEvent.click(screen.getByRole('link'));
            expect(handleClick).toHaveBeenCalledTimes(1);
            expect(wasNotPrevented).toBe(true);
        });

        it.each([{ disabled: true }, { loading: true }])(
            'cannot be used with %o',
            (props) => {
                const handleClick = jest.fn();
                render(
                    <Button href="/courses" onClick={handleClick} {...props}>
                        Courses
                    </Button>
                );
                const link = screen.getByRole('link', { name: 'Courses' });
                expect(link).toHaveAttribute('aria-disabled', 'true');
                expect(link).toHaveAttribute('tabindex', '-1');
                expect(link).not.toHaveAttribute('href');
                expect(link).toHaveStyle(
                    'background: var(--bg-emphasis-brand-disabled)'
                );
                expect(fireEvent.click(link)).toBe(false);
                expect(handleClick).not.toHaveBeenCalled();
            }
        );

        it('renders the component given in as', () => {
            const RouterLink = React.forwardRef<
                HTMLAnchorElement,
                { to?: string; children?: React.ReactNode }
            >(({ to, children, ...props }, ref) => (
                <a href={`/app${to}`} ref={ref} {...props}>
                    {children}
                </a>
            ));
            const props = { to: '/home' };
            render(
                <Button as={RouterLink} {...props}>
                    Home
                </Button>
            );
            expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
                'href',
                '/app/home'
            );
        });

        it('stays a native button with as="button"', () => {
            render(
                <Button as="button" disabled>
                    Save
                </Button>
            );
            expect(screen.getByRole('button')).toBeDisabled();
        });
    });
});
