import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import Button from '../Button';
import Drawer from './Drawer';
import { DrawerProps } from './types';

const TestDrawer = (props: DrawerProps) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div>
            <Button onClick={() => setIsOpen(true)}>Open Drawer</Button>
            <Drawer isOpen={isOpen} onClose={() => setIsOpen(false)} {...props}>
                <div>Drawer Content</div>
            </Drawer>
        </div>
    );
};

describe('Drawer Component', () => {
    // Rendering
    it('does not render initially', () => {
        render(<TestDrawer />);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders on pressing the button', () => {
        render(<TestDrawer />);
        fireEvent.click(screen.getByText('Open Drawer'));
        expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('renders with custom width', () => {
        render(<TestDrawer width="50%" />);
        fireEvent.click(screen.getByText('Open Drawer'));
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByRole('dialog')).toHaveStyle('width: 50%');
    });

    it('renders from left side', () => {
        render(<TestDrawer position="left" />);
        fireEvent.click(screen.getByText('Open Drawer'));
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByRole('dialog')).toHaveStyle('left: 0');
    });

    it('renders from right side', () => {
        render(<TestDrawer position="right" />);
        fireEvent.click(screen.getByText('Open Drawer'));
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByRole('dialog')).toHaveStyle('right: 0');
    });

    it('renders in fullscreen mode', () => {
        render(<TestDrawer fullScreen />);
        fireEvent.click(screen.getByText('Open Drawer'));
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByRole('dialog')).toHaveStyle('width: 100vw');
    });

    it('closes on backdrop click when enabled', () => {
        render(<TestDrawer closeOnBackdropClick />);
        fireEvent.click(screen.getByText('Open Drawer'));
        expect(screen.getByRole('dialog')).toBeInTheDocument();

        const overlay = screen.getByTestId('testid-drawer-wrapper');
        fireEvent.click(overlay);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('does not close on backdrop click when disabled', () => {
        render(<TestDrawer closeOnBackdropClick={false} />);
        fireEvent.click(screen.getByText('Open Drawer'));
        expect(screen.getByRole('dialog')).toBeInTheDocument();

        const overlay = screen.getByTestId('testid-drawer-wrapper');
        fireEvent.click(overlay);
        expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('renders content correctly', () => {
        render(<TestDrawer />);
        fireEvent.click(screen.getByText('Open Drawer'));
        expect(screen.getByText('Drawer Content')).toBeInTheDocument();
    });

    it('applies custom className', () => {
        render(<TestDrawer className="custom-drawer" />);
        fireEvent.click(screen.getByText('Open Drawer'));
        const overlay = screen.getByTestId('testid-drawer-wrapper');
        expect(overlay).toHaveClass('custom-drawer');
    });
});

describe('Drawer swipe', () => {
    const swipe = (distance: number) => {
        const content = screen.getByText('Projects');
        fireEvent.touchStart(content, {
            touches: [{ identifier: 1, clientX: 200, clientY: 0 }],
        });
        fireEvent.touchMove(content, {
            touches: [{ identifier: 1, clientX: 200 + distance, clientY: 0 }],
        });
        fireEvent.touchEnd(content, { touches: [] });
    };

    beforeEach(() => {
        jest.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(
            400
        );
    });

    afterEach(() => jest.restoreAllMocks());

    it('does not react when it is not draggable', () => {
        const onClose = jest.fn();
        render(
            <Drawer isOpen onClose={onClose}>
                Projects
            </Drawer>
        );
        swipe(-300);
        expect(onClose).not.toHaveBeenCalled();
    });

    it.each([
        ['left', -300],
        ['right', 300],
    ] as const)('closes toward the %s edge only', (position, distance) => {
        const onCloseWithReason = jest.fn();
        render(
            <Drawer
                isOpen
                isDraggable
                position={position}
                onCloseWithReason={onCloseWithReason}
            >
                Projects
            </Drawer>
        );
        swipe(-distance);
        expect(onCloseWithReason).not.toHaveBeenCalled();
        swipe(distance);
        expect(onCloseWithReason.mock.calls).toEqual([['swipe']]);
    });

    it.each(['top', 'bottom'] as const)('opens from the %s', (position) => {
        render(<Drawer isOpen position={position} height="320px" />);
        expect(screen.getByRole('dialog')).toHaveStyle({
            [position]: '0px',
            height: '320px',
        });
    });
});

describe('Drawer resize', () => {
    beforeEach(() => {
        jest.spyOn(
            HTMLElement.prototype,
            'offsetWidth',
            'get'
        ).mockImplementation(function getWidth(this: HTMLElement) {
            return parseInt(this.style.width, 10) || 360;
        });
    });

    afterEach(() => jest.restoreAllMocks());

    const renderDrawer = (onWidthChange = jest.fn()) => {
        render(
            <Drawer
                isOpen
                isResizable
                position="right"
                width="360px"
                minWidth={280}
                maxWidth={600}
                onWidthChange={onWidthChange}
            >
                <button type="button">First</button>
            </Drawer>
        );
        return onWidthChange;
    };

    it('has a separator with its limits, after the content', () => {
        renderDrawer();
        const separator = screen.getByRole('separator', {
            name: 'Resize drawer',
        });
        expect(separator).toHaveAttribute('aria-valuenow', '360');
        expect(separator).toHaveAttribute('aria-valuemin', '280');
        expect(separator).toHaveAttribute('aria-valuemax', '600');
        expect(screen.getByText('First')).toHaveFocus();
    });

    it('resizes with the keys and stays between the limits', () => {
        const onWidthChange = renderDrawer();
        const separator = screen.getByRole('separator');
        fireEvent.keyDown(separator, { key: 'ArrowLeft' });
        fireEvent.keyDown(separator, { key: 'ArrowRight', shiftKey: true });
        fireEvent.keyDown(separator, { key: 'Home' });
        fireEvent.keyDown(separator, { key: 'ArrowRight' });
        fireEvent.keyDown(separator, { key: 'End' });
        expect(onWidthChange.mock.calls).toEqual([[376], [312], [280], [600]]);
        expect(separator).toHaveAttribute('aria-valuenow', '600');
    });

    it('switches between the first and the largest width with a click', () => {
        const onWidthChange = renderDrawer();
        const separator = screen.getByRole('separator');
        fireEvent.click(separator);
        fireEvent.click(separator);
        expect(onWidthChange.mock.calls).toEqual([[600], [360]]);
    });
});
