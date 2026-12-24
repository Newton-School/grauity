import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Stepper from '.';

const steps = [
    { id: 'account', label: 'Account', description: 'Name and email' },
    { id: 'education', label: 'Education' },
    { id: 'resume', label: 'Resume' },
    { id: 'review', label: 'Review' },
];

const mockMatchMedia = (initialMatches: boolean) => {
    const listeners = new Set<() => void>();
    const mediaQueryList = {
        matches: initialMatches,
        addEventListener: (_: string, listener: () => void) =>
            listeners.add(listener),
        removeEventListener: (_: string, listener: () => void) =>
            listeners.delete(listener),
    };
    const matchMedia = jest.fn(() => mediaQueryList);
    Object.assign(window, { matchMedia });
    return {
        listeners,
        matchMedia,
        change: (matches: boolean) => {
            mediaQueryList.matches = matches;
            act(() => listeners.forEach((listener) => listener()));
        },
    };
};

describe('Stepper', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
        Reflect.deleteProperty(window, 'matchMedia');
    });

    it('renders the steps as a labelled ordered list', () => {
        render(<Stepper steps={steps} activeStep={1} />);

        expect(screen.getByRole('list', { name: 'Progress' }).tagName).toBe(
            'OL'
        );
        expect(screen.getAllByRole('listitem')).toHaveLength(4);
        expect(screen.getByText('Name and email')).toBeInTheDocument();
    });

    it('derives the status of each step from activeStep', () => {
        render(<Stepper steps={steps} activeStep={2} />);
        const items = screen.getAllByRole('listitem');

        expect(items[0]).toHaveTextContent('Completed');
        expect(items[1]).toHaveTextContent('Completed');
        expect(items[2]).toHaveTextContent('Current');
        expect(items[2]).toHaveAttribute('aria-current', 'step');
        expect(items[3]).toHaveTextContent('Pending');
    });

    it('starts at the first step by default', () => {
        render(<Stepper steps={steps} />);
        expect(screen.getAllByRole('listitem')[0]).toHaveAttribute(
            'aria-current',
            'step'
        );
    });

    it('completes every step when activeStep is past the end', () => {
        render(<Stepper steps={steps} activeStep={4} />);

        expect(screen.getAllByText('Completed')).toHaveLength(4);
        expect(screen.queryByText('Current')).toBeNull();
    });

    it('lets a step override its status', () => {
        const { container } = render(
            <Stepper
                activeStep={2}
                steps={[steps[0], { ...steps[1], status: 'failed' }, steps[2]]}
            />
        );

        expect(screen.getByText('Failed')).toBeInTheDocument();
        expect(
            container.querySelector('[data-mark="close"]')
        ).toBeInTheDocument();
    });

    it('shows numbers for open steps and a check for finished steps', () => {
        const { container } = render(<Stepper steps={steps} activeStep={1} />);

        expect(screen.queryByText('1')).toBeNull();
        ['2', '3', '4'].forEach((number) => {
            expect(screen.getByText(number)).toBeInTheDocument();
        });
        expect(container.querySelectorAll('[data-mark="check"]')).toHaveLength(
            1
        );
    });

    it('has no buttons without onStepClick', () => {
        render(<Stepper steps={steps} activeStep={3} />);
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('calls onStepClick once with the index of a finished step', () => {
        const onStepClick = jest.fn();
        render(
            <Stepper steps={steps} activeStep={2} onStepClick={onStepClick} />
        );

        expect(screen.getAllByRole('button')).toHaveLength(2);
        fireEvent.click(screen.getByRole('button', { name: 'Education' }));
        expect(onStepClick).toHaveBeenCalledTimes(1);
        expect(onStepClick).toHaveBeenCalledWith(1);
    });

    it('does not make a disabled finished step clickable', () => {
        render(
            <Stepper
                activeStep={1}
                onStepClick={jest.fn()}
                steps={[{ ...steps[0], isDisabled: true }, steps[1]]}
            />
        );
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('spreads DOM props and forwards the ref', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Stepper
                ref={ref}
                steps={steps}
                orientation="vertical"
                size="small"
                className="custom"
                data-testid="stepper"
            />
        );
        expect(ref.current).toBe(screen.getByTestId('stepper'));
        expect(ref.current).toHaveClass('custom');
    });

    it.each([[[]], [undefined], [null]])(
        'renders nothing when steps is %p',
        (emptySteps) => {
            const { container } = render(<Stepper steps={emptySteps} />);
            expect(container).toBeEmptyDOMElement();
        }
    );

    it('is compact on a mobile screen', () => {
        const { matchMedia } = mockMatchMedia(true);
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Stepper
                ref={ref}
                steps={steps}
                activeStep={1}
                ariaLabel="Sign-up progress"
                className="custom"
            />
        );
        const group = screen.getByRole('group', { name: 'Sign-up progress' });

        expect(matchMedia).toHaveBeenCalledWith('(max-width: 600px)');
        expect(group).toHaveTextContent('Step 2 of 4');
        expect(group).toHaveTextContent('Education');
        expect(group).toHaveClass('custom');
        expect(ref.current).toBe(group);
        expect(screen.queryByRole('list')).toBeNull();
    });

    it.each([
        [9, 'Step 4 of 4', 'Completed'],
        [-3, 'Step 1 of 4', 'Pending'],
    ])(
        'clamps the compact view when activeStep is %s',
        (activeStep, text, status) => {
            mockMatchMedia(true);
            render(<Stepper steps={steps} activeStep={activeStep} />);

            expect(screen.getByRole('group')).toHaveTextContent(text);
            expect(screen.getByText(status)).toBeInTheDocument();
        }
    );

    it('keeps the full view on mobile when isCompactWhenNarrow is false', () => {
        mockMatchMedia(true);
        render(<Stepper steps={steps} isCompactWhenNarrow={false} />);
        expect(screen.getAllByRole('listitem')).toHaveLength(4);
    });

    it('switches views with the screen size and removes its listener', () => {
        const media = mockMatchMedia(false);
        const { unmount } = render(<Stepper steps={steps} />);
        expect(screen.getByRole('list')).toBeInTheDocument();

        media.change(true);
        expect(screen.queryByRole('list')).toBeNull();
        media.change(false);
        expect(screen.getByRole('list')).toBeInTheDocument();

        unmount();
        expect(media.listeners.size).toBe(0);
    });

    it('follows the width of its element, also in StrictMode', () => {
        const observers = new Set<(width: number) => void>();
        class MockResizeObserver {
            private readonly notify: (width: number) => void;

            constructor(callback: (entries: unknown[]) => void) {
                this.notify = (width) => callback([{ contentRect: { width } }]);
            }

            observe = () => observers.add(this.notify);

            disconnect = () => observers.delete(this.notify);
        }
        Object.assign(window, { ResizeObserver: MockResizeObserver });
        const { unmount } = render(
            <React.StrictMode>
                <Stepper steps={steps} />
            </React.StrictMode>
        );
        const resize = (width: number) =>
            act(() => observers.forEach((notify) => notify(width)));

        expect(observers.size).toBe(1);
        resize(300);
        expect(screen.queryByRole('list')).toBeNull();
        expect(screen.getByRole('group')).toHaveTextContent('Step 1 of 4');
        resize(900);
        expect(screen.getByRole('list')).toBeInTheDocument();

        unmount();
        expect(observers.size).toBe(0);
        Reflect.deleteProperty(window, 'ResizeObserver');
    });

    it('renders on the server', () => {
        expect(
            renderToString(<Stepper steps={steps} activeStep={1} />)
        ).toContain('Education');
    });
});
