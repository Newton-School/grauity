import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React, { useState } from 'react';

import BottomSheet from '../BottomSheet';
import CommandPalette from '../CommandPalette';
import Drawer from '../Drawer';
import FloatingActionButton from '../FloatingActionButton';
import ConfirmationDialog from '../Modal/ConfirmationDialog';
import Modal from '../Modal/Modal';
import MultiStepModal from '../Modal/MultiStepModal';
import PopOver from '../PopOver';
import ResponsiveModal from '../ResponsiveModal';
import Tooltip from '../Tooltip';
import Overlay from './Overlay';

const pressEscape = () =>
    fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' });

describe('Overlay', () => {
    it('does not take focus from an element with autoFocus', () => {
        render(
            <Overlay>
                <button type="button">First</button>
                <input aria-label="Name" {...{ autoFocus: true }} />
            </Overlay>
        );
        expect(screen.getByLabelText('Name')).toHaveFocus();
    });

    it('skips a disabled first element', () => {
        render(
            <Overlay>
                <button type="button" disabled>
                    First
                </button>
                <button type="button">Second</button>
            </Overlay>
        );
        expect(screen.getByText('Second')).toHaveFocus();
    });
});

describe('Overlays that open together', () => {
    const Pair = ({ startsOpen = false, hasThird = false }) => {
        const [layers, setLayers] = useState(startsOpen ? 3 : 0);
        return (
            <>
                <button type="button" onClick={() => setLayers(3)}>
                    Open
                </button>
                <Modal
                    isOpen={layers > 0}
                    title="Outer"
                    hideOnClickAway
                    showCloseButton
                    onClose={() => setLayers(0)}
                >
                    <Drawer
                        isOpen={layers > 1}
                        title="Inner"
                        onClose={() => setLayers(1)}
                    >
                        <button type="button">Inside inner</button>
                        {hasThird && (
                            <Modal
                                isOpen={layers > 2}
                                title="Third"
                                hideOnClickAway
                                onClose={() => setLayers(2)}
                            >
                                <button type="button">Inside third</button>
                            </Modal>
                        )}
                    </Drawer>
                </Modal>
            </>
        );
    };

    const getOrder = () =>
        Array.from(document.querySelectorAll('[role="dialog"]')).map((dialog) =>
            document
                .getElementById(dialog.getAttribute('aria-labelledby'))
                .textContent.trim()
        );

    it.each([true, false])(
        'keeps the inner one on top with startsOpen=%p',
        (startsOpen) => {
            render(<Pair startsOpen={startsOpen} />);
            const trigger = screen.getByText('Open');
            if (!startsOpen) {
                trigger.focus();
                fireEvent.click(trigger);
            }
            expect(getOrder()).toEqual(['Outer', 'Inner']);
            expect(screen.getByText('Inside inner')).toHaveFocus();

            pressEscape();
            expect(getOrder()).toEqual(['Outer']);
            const outer = screen.getByRole('dialog', { name: 'Outer' });
            expect(outer.parentElement).toHaveFocus();

            pressEscape();
            expect(getOrder()).toEqual([]);
            if (!startsOpen) {
                expect(trigger).toHaveFocus();
            }
        }
    );

    it('keeps the order of three layers', () => {
        render(<Pair startsOpen hasThird />);
        expect(getOrder()).toEqual(['Outer', 'Inner', 'Third']);
        expect(screen.getByText('Inside third')).toHaveFocus();
    });

    it('gives focus to the outer one when the inner one takes none', () => {
        render(
            <Modal isOpen hideOnClickAway title="Outer">
                <button type="button">Inside outer</button>
                <Drawer
                    isOpen
                    title="Inner"
                    shouldFocusOnFirstElement={false}
                />
            </Modal>
        );
        expect(getOrder()).toEqual(['Outer', 'Inner']);
        expect(screen.getByText('Inside outer')).toHaveFocus();
    });
});

describe('Modal', () => {
    const Page = (props: Partial<React.ComponentProps<typeof Modal>>) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <>
                <button type="button" onClick={() => setIsOpen(true)}>
                    Open
                </button>
                <Modal
                    hideOnClickAway
                    title="Title"
                    {...props}
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                >
                    <button type="button">Inside</button>
                </Modal>
            </>
        );
    };

    it('moves focus inside and gives it back to the trigger', () => {
        render(<Page />);
        const trigger = screen.getByText('Open');
        trigger.focus();
        fireEvent.click(trigger);
        expect(screen.getByText('Inside')).toHaveFocus();
        pressEscape();
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(trigger).toHaveFocus();
    });

    it('gives focus back when the browser does not focus a clicked button', () => {
        render(<Page />);
        const trigger = screen.getByText('Open');
        const event = jest
            .spyOn(window, 'event', 'get')
            .mockReturnValue({ target: trigger } as unknown as Event);
        fireEvent.click(trigger);
        event.mockRestore();
        expect(screen.getByText('Inside')).toHaveFocus();
        pressEscape();
        expect(trigger).toHaveFocus();
    });

    it('gives focus back to the trigger of a palette that opened it', () => {
        const PalettePage = () => {
            const [layer, setLayer] = useState('');
            return (
                <>
                    <button type="button" onClick={() => setLayer('palette')}>
                        Open
                    </button>
                    <CommandPalette
                        isOpen={layer === 'palette'}
                        onClose={() => {}}
                        groups={[
                            {
                                id: 'actions',
                                items: [
                                    {
                                        id: 'edit',
                                        label: 'Edit',
                                        onSelect: () => setLayer('modal'),
                                    },
                                ],
                            },
                        ]}
                    />
                    <Modal
                        isOpen={layer === 'modal'}
                        hideOnClickAway
                        showCloseButton
                        onClose={() => setLayer('')}
                    />
                </>
            );
        };
        render(<PalettePage />);
        const trigger = screen.getByText('Open');
        trigger.focus();
        fireEvent.click(trigger);
        fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });
        expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
        expect(screen.getByLabelText('Close')).toHaveFocus();
        pressEscape();
        expect(trigger).toHaveFocus();
    });

    it('gives focus back when the close button had autoFocus', () => {
        render(<Page showCloseButton />);
        const trigger = screen.getByText('Open');
        trigger.focus();
        fireEvent.click(trigger);
        expect(screen.getByLabelText('Close')).toHaveFocus();
        fireEvent.click(screen.getByLabelText('Close'));
        expect(trigger).toHaveFocus();
    });

    it('reports why it closes, and calls onClose without arguments', () => {
        const onClose = jest.fn();
        const onCloseWithReason = jest.fn();
        render(
            <Modal
                isOpen
                hideOnClickAway
                showCloseButton
                onClose={onClose}
                onCloseWithReason={onCloseWithReason}
            />
        );
        pressEscape();
        fireEvent.click(screen.getByTestId('testid-modalwrapper'));
        fireEvent.click(screen.getByLabelText('Close'));
        expect(onCloseWithReason.mock.calls).toEqual([
            ['escape'],
            ['overlay'],
            ['close-button'],
        ]);
        expect(onClose.mock.calls).toEqual([[], [], []]);
    });

    it('lets closeOnEscape differ from hideOnClickAway', () => {
        const onClose = jest.fn();
        const { rerender } = render(
            <Modal
                isOpen
                hideOnClickAway={false}
                closeOnEscape
                onClose={onClose}
            />
        );
        pressEscape();
        expect(onClose).toHaveBeenCalledTimes(1);
        rerender(
            <Modal
                isOpen
                hideOnClickAway
                closeOnEscape={false}
                onClose={onClose}
            />
        );
        pressEscape();
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('closes only the modal on top with Escape', () => {
        const onCloseBottom = jest.fn();
        const onCloseTop = jest.fn();
        render(
            <>
                <Modal isOpen hideOnClickAway onClose={onCloseBottom} />
                <Modal isOpen hideOnClickAway onClose={onCloseTop} />
            </>
        );
        pressEscape();
        expect(onCloseTop).toHaveBeenCalledTimes(1);
        expect(onCloseBottom).not.toHaveBeenCalled();
    });

    it('respects shouldDisableScroll', () => {
        render(
            <Modal isOpen hideOnClickAway shouldDisableScroll={false}>
                Text
            </Modal>
        );
        expect(document.body).not.toHaveStyle('overflow: hidden');
    });

    it('names and describes the dialog only with real elements', () => {
        const { rerender } = render(<Modal isOpen hideOnClickAway />);
        const dialog = screen.getByRole('dialog');
        expect(dialog).not.toHaveAttribute('aria-labelledby');
        expect(dialog).not.toHaveAttribute('aria-describedby');
        rerender(
            <Modal isOpen hideOnClickAway title="Title" description="Details" />
        );
        expect(
            screen.getByRole('dialog', { name: 'Title' })
        ).toHaveAccessibleDescription('Details');
        rerender(<Modal isOpen hideOnClickAway ariaLabel="Label" title="T" />);
        expect(
            screen.getByRole('dialog', { name: 'Label' })
        ).toBeInTheDocument();
    });

    it('scrolls the body only when asked', () => {
        const { rerender } = render(
            <Modal isOpen hideOnClickAway>
                Text
            </Modal>
        );
        expect(screen.getByText('Text')).not.toHaveStyle('overflow-y: auto');
        rerender(
            <Modal isOpen hideOnClickAway isBodyScrollable>
                Text
            </Modal>
        );
        expect(screen.getByText('Text')).toHaveStyle('overflow-y: auto');
    });
});

describe('Escape in a field that uses it', () => {
    it.each([
        ['Drawer', Drawer],
        ['BottomSheet', BottomSheet],
    ])('keeps the %s open', (name, Layer: React.ComponentType<any>) => {
        const onClose = jest.fn();
        render(
            <Layer isOpen onClose={onClose}>
                <input
                    aria-label="City"
                    onKeyDown={(event) => event.preventDefault()}
                />
                <input aria-label="Name" />
            </Layer>
        );
        fireEvent.keyDown(screen.getByLabelText('City'), { key: 'Escape' });
        expect(onClose).not.toHaveBeenCalled();
        fireEvent.keyDown(screen.getByLabelText('Name'), { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(1);
    });
});

describe('ConfirmationDialog', () => {
    it('does not react to Escape while it is closed', () => {
        const onCancel = jest.fn();
        render(
            <ConfirmationDialog
                isOpen={false}
                hideOnClickAway
                onCancel={onCancel}
                onConfirm={() => {}}
            />
        );
        pressEscape();
        expect(onCancel).not.toHaveBeenCalled();
    });

    it('blocks the confirm button while it loads', () => {
        const onConfirm = jest.fn();
        render(
            <ConfirmationDialog
                isOpen
                confirmLoading
                onCancel={() => {}}
                onConfirm={onConfirm}
            />
        );
        const confirm = screen.getByText('Confirm').closest('button');
        expect(confirm).toBeDisabled();
        fireEvent.click(confirm);
        expect(onConfirm).not.toHaveBeenCalled();
    });
});

describe('MultiStepModal', () => {
    it('has real buttons for the step dots', () => {
        render(
            <MultiStepModal
                isOpen
                hideOnClickAway={false}
                modalSteps={[
                    { title: 'One', nextButtonText: 'Next' },
                    { title: 'Two', nextButtonText: 'Done' },
                ]}
            />
        );
        const second = screen.getByRole('button', {
            name: 'Go to step 2 of 2',
        });
        expect(second).not.toHaveAttribute('aria-current');
        fireEvent.click(second);
        expect(screen.getByText('Two')).toBeInTheDocument();
        expect(second).toHaveAttribute('aria-current', 'step');
    });
});

describe.each([
    ['Drawer', Drawer, 'testid-drawer-wrapper'],
    ['BottomSheet', BottomSheet, 'testid-bottomsheet-wrapper'],
])('%s', (_, Panel: React.ElementType, wrapperId) => {
    it('reports each close reason', () => {
        const onClose = jest.fn();
        const onCloseWithReason = jest.fn();
        render(
            <Panel
                isOpen
                showCloseButton
                onClose={onClose}
                onCloseWithReason={onCloseWithReason}
            />
        );
        pressEscape();
        fireEvent.click(screen.getByTestId(wrapperId));
        fireEvent.click(screen.getByLabelText('Close'));
        expect(onCloseWithReason.mock.calls).toEqual([
            ['escape'],
            ['overlay'],
            ['close-button'],
        ]);
        expect(onClose).toHaveBeenCalledTimes(3);
    });

    it('stays open on Escape when the backdrop does not close it', () => {
        const onClose = jest.fn();
        const { rerender } = render(
            <Panel isOpen closeOnBackdropClick={false} onClose={onClose} />
        );
        pressEscape();
        expect(onClose).not.toHaveBeenCalled();
        rerender(
            <Panel
                isOpen
                closeOnBackdropClick={false}
                closeOnEscape
                onClose={onClose}
            />
        );
        pressEscape();
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not react to Escape while it is closed', () => {
        const onClose = jest.fn();
        render(<Panel isOpen={false} onClose={onClose} />);
        pressEscape();
        expect(onClose).not.toHaveBeenCalled();
    });

    it('is a named modal dialog, with a header only when needed', () => {
        const { rerender } = render(<Panel isOpen title="Filters" />);
        const dialog = screen.getByRole('dialog', { name: 'Filters' });
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        rerender(<Panel isOpen ariaLabel="Menu" />);
        expect(
            screen.getByRole('dialog', { name: 'Menu' })
        ).toBeInTheDocument();
        expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    });
});

describe('BottomSheet pull down', () => {
    const pull = (distance: number) => {
        const handle = screen.getByRole('dialog').firstElementChild;
        fireEvent.touchStart(handle, { touches: [{ clientY: 100 }] });
        fireEvent.touchMove(handle, {
            touches: [{ clientY: 100 + distance }],
        });
        fireEvent.touchEnd(handle);
    };

    beforeEach(() => {
        jest.spyOn(window, 'requestAnimationFrame').mockImplementation((fn) => {
            fn(0);
            return 0;
        });
    });

    afterEach(() => jest.restoreAllMocks());

    it('closes after a real pull and ignores a small movement', () => {
        const onCloseWithReason = jest.fn();
        render(<BottomSheet isOpen onCloseWithReason={onCloseWithReason} />);
        pull(10);
        expect(onCloseWithReason).not.toHaveBeenCalled();
        pull(120);
        expect(onCloseWithReason).toHaveBeenCalledWith('pull-down');
    });
});

describe('PopOver', () => {
    const Page = (props: Partial<React.ComponentProps<typeof PopOver>>) => {
        const triggerRef = React.useRef<HTMLButtonElement>(null);
        return (
            <>
                <button ref={triggerRef} type="button">
                    Trigger
                </button>
                <PopOver isOpen triggerRef={triggerRef} {...props}>
                    Content
                </PopOver>
            </>
        );
    };

    const setRect = (rect: Partial<DOMRect>) => {
        jest.spyOn(
            HTMLButtonElement.prototype,
            'getBoundingClientRect'
        ).mockReturnValue(rect as DOMRect);
        jest.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(
            200
        );
        jest.spyOn(
            HTMLElement.prototype,
            'offsetHeight',
            'get'
        ).mockReturnValue(100);
    };

    afterEach(() => jest.restoreAllMocks());

    it('closes with Escape, and not when outside click is off', () => {
        const onClose = jest.fn();
        const { rerender } = render(<Page onClose={onClose} />);
        pressEscape();
        expect(onClose).toHaveBeenCalledTimes(1);
        rerender(<Page onClose={onClose} shouldCloseOnOutsideClick={false} />);
        pressEscape();
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('opens above the trigger when the viewport has no space below', () => {
        setRect({
            top: 740,
            left: 300,
            width: 40,
            height: 20,
            right: 340,
            bottom: 760,
        });
        render(<Page />);
        expect(screen.getByText('Content').parentElement).toHaveStyle(
            'top: 636px'
        );
    });

    it('stays below the trigger when the viewport has space', () => {
        setRect({
            top: 100,
            left: 300,
            width: 40,
            height: 20,
            right: 340,
            bottom: 120,
        });
        render(<Page />);
        expect(screen.getByText('Content').parentElement).toHaveStyle(
            'top: 124px'
        );
    });
});

describe('Tooltip', () => {
    const originalMatches = Element.prototype.matches;

    const setFocusVisible = (isVisible: boolean) => {
        Element.prototype.matches = function matches(selector: string) {
            return selector === ':focus-visible'
                ? isVisible
                : originalMatches.call(this, selector);
        };
    };

    afterEach(() => {
        Element.prototype.matches = originalMatches;
        jest.useRealTimers();
    });

    it('opens on keyboard focus and closes on blur and Escape', () => {
        setFocusVisible(true);
        render(
            <Tooltip content="Help">
                <button type="button">Target</button>
            </Tooltip>
        );
        const target = screen.getByText('Target');
        fireEvent.focusIn(target);
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
        expect(target).toHaveAccessibleDescription('Help');
        fireEvent.focusOut(target);
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
        expect(target).not.toHaveAttribute('aria-describedby');
        fireEvent.focusIn(target);
        pressEscape();
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('does not open when a mouse click gives focus', () => {
        setFocusVisible(false);
        render(
            <Tooltip content="Help">
                <button type="button">Target</button>
            </Tooltip>
        );
        fireEvent.focusIn(screen.getByText('Target'));
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('keeps the ref, the style and the description of the child', () => {
        const ref = React.createRef<HTMLButtonElement>();
        render(
            <>
                <Tooltip content="Help" isOpen>
                    <button
                        ref={ref}
                        type="button"
                        style={{ color: 'red' }}
                        aria-describedby="note"
                    >
                        Target
                    </button>
                </Tooltip>
                <span id="note">Note</span>
            </>
        );
        const target = screen.getByText('Target');
        expect(ref.current).toBe(target);
        expect(target).toHaveStyle({ color: 'red', position: 'relative' });
        expect(target).toHaveAccessibleDescription('Note Help');
    });

    it('waits for the delay and cancels it on leave', () => {
        jest.useFakeTimers();
        render(
            <Tooltip content="Help" delay={300}>
                <button type="button">Target</button>
            </Tooltip>
        );
        const target = screen.getByText('Target');
        fireEvent.mouseEnter(target);
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
        fireEvent.mouseLeave(target);
        act(() => {
            jest.advanceTimersByTime(300);
        });
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('renders in the body when it is portaled', () => {
        const { container } = render(
            <Tooltip content="Help" isOpen isPortaled>
                <button type="button">Target</button>
            </Tooltip>
        );
        expect(container).not.toContainElement(screen.getByRole('tooltip'));
    });
});

describe('FloatingActionButton', () => {
    it('works with the keyboard when it has a label', () => {
        const onClick = jest.fn();
        render(
            <FloatingActionButton ariaLabel="Add" onClick={onClick}>
                <span>+</span>
            </FloatingActionButton>
        );
        const button = screen.getByRole('button', { name: 'Add' });
        expect(button).toHaveAttribute('tabindex', '0');
        fireEvent.keyDown(button, { key: 'Enter' });
        fireEvent.keyDown(button, { key: ' ' });
        fireEvent.keyDown(button, { key: 'a' });
        expect(onClick).toHaveBeenCalledTimes(2);
    });

    it('does not add a second button around an own button', () => {
        render(
            <FloatingActionButton>
                <button type="button">Add</button>
            </FloatingActionButton>
        );
        expect(screen.getAllByRole('button')).toHaveLength(1);
    });
});

describe('ResponsiveModal', () => {
    const originalMatchMedia = window.matchMedia;

    const setMobile = (isMobile: boolean) => {
        window.matchMedia = jest.fn(
            () =>
                ({
                    matches: isMobile,
                    addEventListener: () => {},
                    removeEventListener: () => {},
                } as unknown as MediaQueryList)
        );
    };

    afterEach(() => {
        window.matchMedia = originalMatchMedia;
    });

    const modal = (props = {}) => (
        <ResponsiveModal
            isOpen
            title="Edit profile"
            description="Change your details"
            action={<button type="button">Save</button>}
            {...props}
        >
            Form
        </ResponsiveModal>
    );

    it('is a modal on a wide screen and a sheet on a mobile screen', () => {
        setMobile(false);
        const wide = render(modal());
        expect(screen.getByTestId('testid-modalwrapper')).toBeInTheDocument();
        wide.unmount();
        setMobile(true);
        render(modal());
        expect(
            screen.getByTestId('testid-bottomsheet-wrapper')
        ).toBeInTheDocument();
        expect(
            screen.getByRole('dialog', { name: 'Edit profile' })
        ).toBeInTheDocument();
        ['Change your details', 'Form', 'Save'].forEach((text) =>
            expect(screen.getByText(text)).toBeInTheDocument()
        );
    });

    it('does not close from outside when hideOnClickAway is false', () => {
        setMobile(true);
        const onClose = jest.fn();
        render(modal({ onClose, hideOnClickAway: false }));
        pressEscape();
        fireEvent.click(screen.getByTestId('testid-bottomsheet-wrapper'));
        expect(onClose).not.toHaveBeenCalled();
    });
});
