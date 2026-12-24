import '@testing-library/jest-dom';

import {
    act,
    cleanup,
    fireEvent,
    render,
    screen,
    waitFor,
} from '@testing-library/react';
import React from 'react';

import { MultiStepModalProps } from '../types';
import MultiStepModal from '.';

describe('MultiStepModal', () => {
    const defaultProps: MultiStepModalProps = {
        isOpen: true,
        modalSteps: [
            {
                banner: (
                    <img
                        src="https://via.placeholder.com/300x100"
                        alt="Banner"
                    />
                ),
                title: 'Step 1',
                description: 'Description for step 1',
                body: 'Body for step 1',
                nextButtonText: 'Next',
                showBackButton: false,
                buttonVariant: 'primary',
            },
            {
                banner: 'Banner 2',
                title: 'Step 2',
                description: 'Description for step 2',
                body: <div>Body for step 2</div>,
                nextButtonText: 'Finish',
                showBackButton: true,
                buttonVariant: 'secondary',
            },
        ],
        hideOnClickAway: false,
        blurBackground: false,
        onClose: jest.fn(),
        onFinalStep: jest.fn(),
        mobileBottomFullWidth: false,
        onStepChange: jest.fn(),
        showModalStepsPagination: true,
        modalPadding: '20px',
        modalBodyMargin: '12px 0 0 0',
        showCloseButton: true,
    };

    it('renders the first step correctly', () => {
        render(<MultiStepModal {...defaultProps} />);
        expect(screen.getByText('Step 1')).toBeInTheDocument();
        expect(screen.getByText('Description for step 1')).toBeInTheDocument();
        expect(screen.getByAltText('Banner')).toBeInTheDocument();
    });

    it('navigates to the next step when the next button is clicked', () => {
        render(<MultiStepModal {...defaultProps} />);
        fireEvent.click(screen.getByText('Next'));
        expect(screen.getByText('Step 2')).toBeInTheDocument();
        expect(screen.getByText('Description for step 2')).toBeInTheDocument();
        expect(screen.getByText('Body for step 2')).toBeInTheDocument();
    });

    it('navigates to the previous step when the back button is clicked', () => {
        render(<MultiStepModal {...defaultProps} />);
        fireEvent.click(screen.getByText('Next'));
        fireEvent.click(screen.getByText('Back'));
        expect(screen.getByText('Step 1')).toBeInTheDocument();
        expect(screen.getByText('Description for step 1')).toBeInTheDocument();
        expect(screen.getByAltText('Banner')).toBeInTheDocument();
    });

    it('calls onStepChange when the step changes', () => {
        const onStepChange = jest.fn();
        render(
            <MultiStepModal {...defaultProps} onStepChange={onStepChange} />
        );
        fireEvent.click(screen.getByText('Next'));
        expect(onStepChange).toHaveBeenCalledTimes(1);
    });

    it('calls onFinalStep and onClose when the final step button is clicked', () => {
        const onFinalStep = jest.fn();
        const onClose = jest.fn();
        render(
            <MultiStepModal
                {...defaultProps}
                onFinalStep={onFinalStep}
                onClose={onClose}
            />
        );
        fireEvent.click(screen.getByText('Next'));
        fireEvent.click(screen.getByText('Finish'));
        expect(onFinalStep).toHaveBeenCalledTimes(1);
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('renders the close button when stated', () => {
        render(<MultiStepModal {...defaultProps} showCloseButton />);
        expect(screen.getByTestId('testid-iconbutton')).toBeInTheDocument();
    });

    it('renders the close button and calls onClose when clicked', () => {
        const onClose = jest.fn();
        render(
            <MultiStepModal
                {...defaultProps}
                showCloseButton
                onClose={onClose}
            />
        );
        fireEvent.click(screen.getByTestId('testid-iconbutton'));
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not render the close button when showCloseButton is false', () => {
        render(<MultiStepModal {...defaultProps} showCloseButton={false} />);
        expect(
            screen.queryByTestId('testid-iconbutton')
        ).not.toBeInTheDocument();
    });

    it('passes the index of the new step to onStepChange', () => {
        const onStepChange = jest.fn();
        render(
            <MultiStepModal {...defaultProps} onStepChange={onStepChange} />
        );
        fireEvent.click(screen.getByText('Next'));
        expect(onStepChange).toHaveBeenLastCalledWith(1);
        fireEvent.click(screen.getByText('Back'));
        expect(onStepChange).toHaveBeenLastCalledWith(0);
    });

    describe('tour', () => {
        const steps: MultiStepModalProps['modalSteps'] = [
            { target: '#first', title: 'First', description: 'One' },
            { title: 'Second' },
            { target: '#late', title: 'Third' },
        ];
        const getCard = () => screen.getByTestId('testid-tour-card');
        const addTarget = (id: string) => {
            const target = document.createElement('div');
            target.id = id;
            target.getClientRects = () => [{}] as unknown as DOMRectList;
            document.body.appendChild(target);
        };

        beforeEach(() => {
            addTarget('first');
        });

        afterEach(() => {
            cleanup();
            document.querySelectorAll('#first, #late').forEach((target) => {
                target.remove();
            });
        });

        it('shows the steps without a tour when no step has a target', () => {
            render(<MultiStepModal {...defaultProps} />);
            expect(
                screen.queryByTestId('testid-tour-card')
            ).not.toBeInTheDocument();
        });

        it('names the card, and goes forward and back', () => {
            render(<MultiStepModal modalSteps={steps} />);
            expect(getCard()).toHaveAccessibleName('First');
            expect(getCard()).toHaveAccessibleDescription('One');
            expect(screen.queryByText('Back')).not.toBeInTheDocument();
            fireEvent.click(screen.getByText('Next'));
            expect(getCard()).toHaveAccessibleName('Second');
            expect(screen.getByText('2 / 3')).toBeInTheDocument();
            fireEvent.click(screen.getByText('Back'));
            expect(getCard()).toHaveAccessibleName('First');
        });

        it('puts a step without a target in the centre', () => {
            render(<MultiStepModal modalSteps={steps} />);
            expect(getCard()).not.toHaveStyle('top: 50%');
            fireEvent.click(screen.getByText('Next'));
            expect(getCard()).toHaveStyle('top: 50%');
        });

        it('finds a target that comes to the page later', async () => {
            render(<MultiStepModal modalSteps={steps} />);
            fireEvent.click(screen.getByText('Next'));
            fireEvent.click(screen.getByText('Next'));
            expect(getCard()).toHaveStyle('top: 50%');
            await act(async () => {
                addTarget('late');
            });
            expect(getCard()).not.toHaveStyle('top: 50%');
            await act(async () => {
                document.querySelector('#late').remove();
            });
            expect(getCard()).toHaveStyle('top: 50%');
        });

        it('finishes with onFinalStep and onClose', () => {
            const onFinalStep = jest.fn();
            const onClose = jest.fn();
            render(
                <MultiStepModal
                    modalSteps={steps.slice(0, 1)}
                    onFinalStep={onFinalStep}
                    onClose={onClose}
                />
            );
            expect(screen.queryByText('Skip')).not.toBeInTheDocument();
            fireEvent.click(screen.getByText('Done'));
            expect(onFinalStep).toHaveBeenCalledTimes(1);
            expect(onClose).toHaveBeenCalledTimes(1);
        });

        it('leaves with Skip and with Escape', () => {
            const onFinalStep = jest.fn();
            const onClose = jest.fn();
            render(
                <MultiStepModal
                    modalSteps={steps}
                    onFinalStep={onFinalStep}
                    onClose={onClose}
                />
            );
            fireEvent.click(screen.getByText('Skip'));
            fireEvent.keyDown(document, { key: 'Escape' });
            expect(onClose).toHaveBeenCalledTimes(2);
            expect(onFinalStep).not.toHaveBeenCalled();
        });

        it('does not leave with Escape when there is no way out', () => {
            const onClose = jest.fn();
            render(
                <MultiStepModal
                    modalSteps={steps}
                    showSkipButton={false}
                    onClose={onClose}
                />
            );
            fireEvent.keyDown(document, { key: 'Escape' });
            expect(onClose).not.toHaveBeenCalled();
        });

        it('keeps the focus in the card and gives it back', async () => {
            const opener = document.createElement('button');
            document.body.appendChild(opener);
            opener.focus();
            const { rerender } = render(<MultiStepModal modalSteps={steps} />);
            const next = screen.getByText('Next').closest('button');
            expect(next).toHaveFocus();
            fireEvent.keyDown(document, { key: 'Tab' });
            expect(screen.getByText('Skip').closest('button')).toHaveFocus();
            fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
            expect(next).toHaveFocus();
            rerender(<MultiStepModal modalSteps={steps} isOpen={false} />);
            await waitFor(() => expect(opener).toHaveFocus());
            opener.remove();
        });

        it('starts at the first step when it opens again', async () => {
            const onStepChange = jest.fn();
            const { rerender } = render(
                <MultiStepModal
                    modalSteps={steps}
                    onStepChange={onStepChange}
                />
            );
            fireEvent.click(screen.getByText('Next'));
            rerender(
                <MultiStepModal
                    modalSteps={steps}
                    onStepChange={onStepChange}
                    isOpen={false}
                />
            );
            await waitFor(() =>
                expect(
                    screen.queryByTestId('testid-tour-card')
                ).not.toBeInTheDocument()
            );
            rerender(
                <MultiStepModal
                    modalSteps={steps}
                    onStepChange={onStepChange}
                />
            );
            expect(getCard()).toHaveAccessibleName('First');
            expect(onStepChange).toHaveBeenCalledTimes(1);
        });
    });
});
