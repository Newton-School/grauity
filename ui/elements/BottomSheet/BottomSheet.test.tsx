import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import Button from '../Button';
import BottomSheet from './BottomSheet';
import { BottomSheetProps } from './types';

const TestBottomSheet = (props: BottomSheetProps) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div>
            <Button onClick={() => setIsOpen(true)}>Open BottomSheet</Button>
            <BottomSheet
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                {...props}
            >
                <div>BottomSheet Content</div>
            </BottomSheet>
        </div>
    );
};

describe('BottomSheet Component', () => {
    // Rendering
    it('does not render initially', () => {
        render(<TestBottomSheet />);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    it('renders on pressing the button', () => {
        render(<TestBottomSheet />);
        fireEvent.click(screen.getByText('Open BottomSheet'));
        expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
});

describe('BottomSheet snap points', () => {
    beforeEach(() => {
        jest.spyOn(
            HTMLElement.prototype,
            'offsetHeight',
            'get'
        ).mockReturnValue(768);
        let time = 0;
        jest.spyOn(Event.prototype, 'timeStamp', 'get').mockImplementation(
            () => {
                time += 1000;
                return time;
            }
        );
    });

    afterEach(() => jest.restoreAllMocks());

    const getOffset = () =>
        screen.getByRole('dialog').style.translate || '0px 0px';

    const swipe = (target: HTMLElement, distance: number) => {
        fireEvent.touchStart(target, {
            touches: [{ identifier: 1, clientX: 0, clientY: 300 }],
        });
        fireEvent.touchMove(target, {
            touches: [{ identifier: 1, clientX: 0, clientY: 300 + distance }],
        });
        fireEvent.touchEnd(target, { touches: [] });
    };

    it('keeps a plain handle when there are no snap points', () => {
        render(<BottomSheet isOpen />);
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('opens at the default point and moves with a click and the keys', () => {
        const onSnapPointChange = jest.fn();
        render(
            <BottomSheet
                isOpen
                snapPoints={[0.25, 0.5, 1]}
                defaultSnapPoint={0.5}
                onSnapPointChange={onSnapPointChange}
                dragHandleLabel="Change the height"
            />
        );
        const handle = screen.getByRole('button', {
            name: 'Change the height',
        });
        expect(getOffset()).toBe('0px 384px');
        expect(handle).toHaveAttribute('aria-expanded', 'false');
        fireEvent.click(handle);
        expect(getOffset()).toBe('0px 0px');
        expect(handle).toHaveAttribute('aria-expanded', 'true');
        fireEvent.click(handle);
        expect(getOffset()).toBe('0px 576px');
        fireEvent.keyDown(handle, { key: 'ArrowUp' });
        fireEvent.keyDown(handle, { key: 'End' });
        fireEvent.keyDown(handle, { key: 'ArrowUp' });
        fireEvent.keyDown(handle, { key: 'Home' });
        expect(onSnapPointChange.mock.calls).toEqual([
            [1],
            [0.25],
            [0.5],
            [1],
            [0.25],
        ]);
    });

    it('stays at the controlled point', () => {
        const onSnapPointChange = jest.fn();
        const sheet = (activeSnapPoint: number) => (
            <BottomSheet
                isOpen
                snapPoints={[192, 1]}
                activeSnapPoint={activeSnapPoint}
                onSnapPointChange={onSnapPointChange}
            />
        );
        const { rerender } = render(sheet(192));
        fireEvent.click(screen.getByRole('button', { name: 'Resize' }));
        expect(onSnapPointChange).toHaveBeenCalledWith(1);
        expect(getOffset()).toBe('0px 576px');
        rerender(sheet(1));
        expect(getOffset()).toBe('0px 0px');
    });

    it('drags from the content and closes past the smallest point', () => {
        const onCloseWithReason = jest.fn();
        const onSnapPointChange = jest.fn();
        render(
            <BottomSheet
                isOpen
                snapPoints={[0.5, 1]}
                onSnapPointChange={onSnapPointChange}
                onCloseWithReason={onCloseWithReason}
            >
                Files
            </BottomSheet>
        );
        swipe(screen.getByText('Files'), -300);
        expect(onSnapPointChange).toHaveBeenLastCalledWith(1);
        swipe(screen.getByText('Files'), 300);
        expect(onSnapPointChange).toHaveBeenLastCalledWith(0.5);
        expect(onCloseWithReason).not.toHaveBeenCalled();
        swipe(screen.getByText('Files'), 200);
        expect(onCloseWithReason).toHaveBeenCalledWith('pull-down');
    });

    it('goes back when the page keeps the sheet open', () => {
        const onClose = jest.fn();
        render(<BottomSheet isOpen snapPoints={[0.5, 1]} onClose={onClose} />);
        swipe(screen.getByRole('dialog'), 200);
        expect(onClose).toHaveBeenCalledTimes(1);
        expect(getOffset()).toBe('0px 384px');
    });

    it('does not block the page when it is not modal', () => {
        render(<BottomSheet isOpen isModal={false} snapPoints={[0.5]} />);
        expect(screen.getByRole('dialog')).not.toHaveAttribute('aria-modal');
        expect(document.body).not.toHaveStyle('overflow: hidden');
        expect(screen.getByTestId('testid-bottomsheet-wrapper')).toHaveStyle(
            'pointer-events: none'
        );
    });
});
