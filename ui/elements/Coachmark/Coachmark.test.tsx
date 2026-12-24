import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React, { useRef, useState } from 'react';
import { renderToString } from 'react-dom/server';

import ThemeScope from '../ThemeScope';
import Coachmark, { CoachmarkProps, CoachmarkStep } from '.';
import { travelToTarget } from './utils';

const steps: CoachmarkStep[] = [
    { target: '#editor', title: 'Editor', content: 'Write the text here.' },
    { target: '#run', title: 'Run', content: 'See a preview.' },
    { target: '#submit', title: 'Submit', content: 'Send the page.' },
];

const scrollIntoView = jest.fn();

const Page = ({ children }: { children?: React.ReactNode }) => (
    <div>
        <div id="editor">Editor</div>
        <button id="run" type="button">
            Run
        </button>
        <button id="submit" type="button">
            Submit
        </button>
        {children}
    </div>
);

const flush = () => act(async () => {});

const setup = async (props: Partial<CoachmarkProps> = {}) => {
    const onClose = jest.fn();
    const onStepChange = jest.fn();
    const view = render(
        <Page>
            <Coachmark
                steps={steps}
                isOpen
                onClose={onClose}
                onStepChange={onStepChange}
                {...props}
            />
        </Page>
    );
    await flush();
    return { ...view, onClose, onStepChange };
};

const click = async (name: string) => {
    fireEvent.click(screen.getByRole('button', { name }));
    await flush();
};

const getDialog = (name: string) => screen.getByRole('dialog', { name });

describe('Coachmark', () => {
    beforeEach(() => {
        scrollIntoView.mockClear();
        Object.assign(HTMLElement.prototype, { scrollIntoView });
        HTMLElement.prototype.getClientRects = () =>
            [{ width: 1 }] as unknown as DOMRectList;
    });

    afterEach(() => {
        Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView');
        Reflect.deleteProperty(HTMLElement.prototype, 'getClientRects');
    });

    it('renders nothing when it is closed', async () => {
        await setup({ isOpen: false });
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('shows a labelled modal dialog with progress', async () => {
        await setup();
        const dialog = getDialog('Editor');
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        expect(dialog).toHaveAccessibleDescription('Write the text here.');
        expect(screen.getByText('1 of 3')).toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: 'Back' })
        ).not.toBeInTheDocument();
    });

    it('uses the content as the name when there is no title', async () => {
        await setup({ steps: [{ target: '#run', content: 'Run it.' }] });
        expect(getDialog('Run it.')).not.toHaveAttribute('aria-describedby');
    });

    it('scrolls to the target once per step and frames it', async () => {
        await setup();
        expect(scrollIntoView).toHaveBeenCalledTimes(1);
        expect(scrollIntoView.mock.instances[0]).toHaveAttribute(
            'id',
            'editor'
        );
        await click('Next');
        expect(scrollIntoView).toHaveBeenCalledTimes(2);
        expect(scrollIntoView.mock.instances[1]).toHaveAttribute('id', 'run');
        expect(screen.getByTestId('testid-coachmark-highlight')).toHaveStyle({
            width: '12px',
            height: '12px',
            top: '-6px',
        });
    });

    it('moves forward, back and finishes', async () => {
        const { onStepChange, onClose } = await setup();
        await click('Next');
        expect(getDialog('Run')).toBeInTheDocument();
        expect(screen.getByText('2 of 3')).toBeInTheDocument();
        await click('Back');
        expect(getDialog('Editor')).toBeInTheDocument();
        await click('Next');
        await click('Next');
        expect(onStepChange.mock.calls).toEqual([[1], [0], [1], [2]]);
        expect(
            screen.queryByRole('button', { name: 'Skip' })
        ).not.toBeInTheDocument();
        await click('Done');
        expect(onClose).toHaveBeenCalledTimes(1);
        expect(onClose).toHaveBeenCalledWith('finished');
    });

    it('skips from the button', async () => {
        const { onClose } = await setup();
        await click('Skip');
        expect(onClose).toHaveBeenCalledTimes(1);
        expect(onClose).toHaveBeenCalledWith('skipped');
    });

    it('skips on Escape, and stops listening after unmount', async () => {
        const { onClose, unmount } = await setup();
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledWith('skipped');
        unmount();
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('focuses the next button and keeps focus inside', async () => {
        await setup({ defaultActiveStep: 1 });
        const next = screen.getByRole('button', { name: 'Next' });
        const skip = screen.getByRole('button', { name: 'Skip' });
        expect(next).toHaveFocus();
        fireEvent.keyDown(next, { key: 'Tab' });
        expect(skip).toHaveFocus();
        fireEvent.keyDown(skip, { key: 'Tab', shiftKey: true });
        expect(next).toHaveFocus();
        await click('Next');
        expect(screen.getByRole('button', { name: 'Done' })).toHaveFocus();
    });

    it('returns focus to the opener', async () => {
        const Tour = () => {
            const [isOpen, setIsOpen] = useState(false);
            return (
                <Page>
                    <button type="button" onClick={() => setIsOpen(true)}>
                        Take the tour
                    </button>
                    <Coachmark
                        steps={steps}
                        isOpen={isOpen}
                        onClose={() => setIsOpen(false)}
                    />
                </Page>
            );
        };
        render(<Tour />);
        const opener = screen.getByRole('button', { name: 'Take the tour' });
        opener.focus();
        fireEvent.click(opener);
        await flush();
        expect(opener).not.toHaveFocus();
        await click('Skip');
        expect(opener).toHaveFocus();
    });

    it('accepts a ref as the target', async () => {
        const WithRef = () => {
            const ref = useRef<HTMLDivElement>(null);
            return (
                <>
                    <div ref={ref}>Score</div>
                    <Coachmark
                        steps={[{ target: ref, content: 'Your score.' }]}
                        isOpen
                        onClose={jest.fn()}
                    />
                </>
            );
        };
        render(<WithRef />);
        await flush();
        expect(getDialog('Your score.')).toBeInTheDocument();
    });

    it('steps over missing and invalid targets in both directions', async () => {
        const { onStepChange } = await setup({
            steps: [
                steps[0],
                { target: '#missing', content: 'Missing' },
                { target: '###', content: 'Invalid' },
                { target: { current: null }, content: 'Empty ref' },
                steps[2],
            ],
        });
        await click('Next');
        expect(onStepChange).toHaveBeenLastCalledWith(4);
        expect(screen.getByText('5 of 5')).toBeInTheDocument();
        await click('Back');
        expect(onStepChange).toHaveBeenLastCalledWith(0);
    });

    it('starts at the first step that has a target', async () => {
        const { onStepChange } = await setup({
            steps: [{ target: '#missing', content: 'Missing' }, steps[1]],
        });
        expect(onStepChange).toHaveBeenCalledWith(1);
        expect(getDialog('Run')).toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: 'Back' })
        ).not.toBeInTheDocument();
    });

    it('finishes when the remaining targets are missing', async () => {
        const { onClose } = await setup({
            steps: [steps[0], { target: '#missing', content: 'Missing' }],
        });
        await click('Next');
        expect(onClose).toHaveBeenCalledWith('finished');
    });

    it.each([[[]], [[{ target: '#missing', content: 'Missing' }]]])(
        'reports that no step is available: %j',
        async (list) => {
            const { onClose } = await setup({ steps: list });
            expect(onClose).toHaveBeenCalledWith('unavailable');
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        }
    );

    it('follows a controlled step', async () => {
        const { onStepChange, onClose, rerender } = await setup({
            activeStep: 0,
        });
        await click('Next');
        expect(onStepChange).toHaveBeenCalledWith(1);
        expect(getDialog('Editor')).toBeInTheDocument();
        rerender(
            <Page>
                <Coachmark
                    steps={steps}
                    isOpen
                    onClose={onClose}
                    activeStep={1}
                />
            </Page>
        );
        await flush();
        expect(getDialog('Run')).toBeInTheDocument();
    });

    it('does not scroll or refocus when the parent renders again', async () => {
        const tour = () => (
            <Page>
                <Coachmark
                    steps={steps.map((step) => ({ ...step }))}
                    isOpen
                    onClose={jest.fn()}
                />
            </Page>
        );
        const { rerender } = render(tour());
        await flush();
        const skip = screen.getByRole('button', { name: 'Skip' });
        skip.focus();
        rerender(tour());
        await flush();
        expect(skip).toHaveFocus();
        expect(scrollIntoView).toHaveBeenCalledTimes(1);
    });

    it('keeps the theme of its parent in the portal', async () => {
        render(
            <ThemeScope applyTheme="dark">
                <Page>
                    <Coachmark steps={steps} isOpen onClose={jest.fn()} />
                </Page>
            </ThemeScope>
        );
        await flush();
        const dialog = getDialog('Editor');
        expect(dialog.closest('.grauity-theme-dark')).toBeInTheDocument();
        expect(dialog.closest('.grauity-theme-dark').parentElement).toBe(
            document.body
        );
    });

    it('forwards the ref and spreads DOM props on the card', async () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Page>
                <Coachmark
                    ref={ref}
                    steps={steps}
                    isOpen
                    onClose={jest.fn()}
                    className="custom"
                    id="tour"
                />
            </Page>
        );
        await flush();
        expect(ref.current).toBe(getDialog('Editor'));
        expect(ref.current).toHaveClass('custom');
        expect(ref.current).toHaveAttribute('id', 'tour');
    });

    it('works without scrollIntoView', async () => {
        Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView');
        await setup();
        expect(getDialog('Editor')).toBeInTheDocument();
    });

    it('renders nothing on the server', () => {
        expect(
            renderToString(
                <Coachmark steps={steps} isOpen onClose={jest.fn()} />
            )
        ).toBe('');
    });
});

describe('travelToTarget', () => {
    it('moves from the last target only when there is one', () => {
        const animate = jest.fn();
        const highlight = Object.assign(document.createElement('div'), {
            animate,
        });
        const target = document.createElement('div');
        target.getBoundingClientRect = () =>
            ({ top: 20, left: 30, width: 100, height: 40 } as DOMRect);
        travelToTarget(target, highlight, 4);
        expect(animate).not.toHaveBeenCalled();
        expect(highlight).toHaveStyle({ top: '16px', width: '108px' });
        target.getBoundingClientRect = () =>
            ({ top: 90, left: 0, width: 50, height: 40 } as DOMRect);
        travelToTarget(target, highlight, 4);
        const [[from, to]] = animate.mock.calls[0];
        expect(from.top).toBe('16px');
        expect(to.top).toBe('86px');
        highlight.style.setProperty('--motion-distance-4px', '0px');
        travelToTarget(target, highlight, 4);
        expect(animate).toHaveBeenCalledTimes(1);
    });
});
