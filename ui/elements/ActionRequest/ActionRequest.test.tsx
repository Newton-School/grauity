import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import { ComponentColor } from '../../foundations';
import { getCssValue } from '../ChoiceCardGroup/testUtils';
import ActionRequest from '.';

const DETAILS = [{ label: 'To', value: '42 people' }];

describe('ActionRequest', () => {
    it('names the group and describes it', () => {
        render(
            <ActionRequest title="Send it?" description="Check it first." />
        );
        const group = screen.getByRole('group', { name: 'Send it?' });
        expect(group).toHaveAccessibleDescription('Check it first.');
    });

    it('sends the decision and the remember choice', () => {
        const onApprove = jest.fn();
        const onDeny = jest.fn();
        render(
            <ActionRequest
                title="Send it?"
                showRemember
                onApprove={onApprove}
                onDeny={onDeny}
            />
        );
        fireEvent.click(screen.getByRole('button', { name: 'Deny' }));
        expect(onDeny).toHaveBeenCalledWith({ shouldRemember: false });
        expect(screen.getByRole('group')).toHaveFocus();

        fireEvent.click(
            screen.getByRole('checkbox', { name: 'Do not ask again' })
        );
        fireEvent.click(screen.getByRole('button', { name: 'Allow' }));
        expect(onApprove).toHaveBeenCalledWith({ shouldRemember: true });
        expect(onApprove).toHaveBeenCalledTimes(1);
    });

    it('shows Edit only with a handler and blocks all buttons', () => {
        const onApprove = jest.fn();
        const { rerender } = render(<ActionRequest title="Send it?" />);
        expect(screen.queryByRole('button', { name: 'Edit' })).toBeNull();

        rerender(
            <ActionRequest
                title="Send it?"
                onEdit={jest.fn()}
                onApprove={onApprove}
                isDisabled
            />
        );
        screen
            .getAllByRole('button')
            .forEach((button) => expect(button).toBeDisabled());
        fireEvent.click(screen.getByRole('button', { name: 'Allow' }));
        expect(onApprove).not.toHaveBeenCalled();
    });

    it('announces the result and hides the actions', () => {
        const { rerender } = render(
            <ActionRequest title="Send it" description="Text" />
        );
        expect(screen.getByRole('status')).toBeEmptyDOMElement();

        rerender(
            <ActionRequest
                title="Send it"
                description="Text"
                status="approved"
                resolution="Allowed by Ada"
            />
        );
        expect(screen.getByRole('status')).toHaveTextContent('Allowed');
        expect(screen.getByText('Allowed by Ada')).toBeVisible();
        expect(screen.queryByRole('button')).toBeNull();
        expect(screen.getByRole('group')).not.toHaveAttribute(
            'aria-describedby'
        );
    });

    it('opens and closes the details of a finished request', () => {
        const onExpandedChange = jest.fn();
        render(
            <ActionRequest
                title="Send it"
                status="denied"
                details={DETAILS}
                onToggle={onExpandedChange}
            />
        );
        expect(screen.queryByText('42 people')).toBeNull();
        const toggle = screen.getByRole('button', { name: 'Show details' });
        expect(toggle).toHaveAttribute('aria-expanded', 'false');

        fireEvent.click(toggle);
        expect(screen.getByText('42 people')).toBeVisible();
        expect(onExpandedChange).toHaveBeenLastCalledWith(true);

        fireEvent.click(screen.getByRole('button', { name: 'Hide details' }));
        expect(screen.queryByText('42 people')).toBeNull();
    });

    it('keeps the details visible when it cannot collapse', () => {
        render(
            <ActionRequest
                title="Send it"
                status="failed"
                details={DETAILS}
                isCollapsible={false}
            />
        );
        expect(screen.getByText('42 people')).toBeVisible();
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('takes own actions, texts and status settings', () => {
        const onApprove = jest.fn();
        const { rerender } = render(
            <ActionRequest
                title="Read it?"
                onApprove={onApprove}
                renderActions={({ approve }) => (
                    <button type="button" onClick={approve}>
                        This time
                    </button>
                )}
            />
        );
        expect(screen.getAllByRole('button')).toHaveLength(1);
        fireEvent.click(screen.getByRole('button'));
        expect(onApprove).toHaveBeenCalledTimes(1);

        rerender(
            <ActionRequest
                title="Read it"
                status="approved"
                statuses={{ approved: { icon: <i data-testid="own" /> } }}
                labels={{ status: { approved: 'Done' } }}
            />
        );
        expect(screen.getByTestId('own')).toBeInTheDocument();
        expect(screen.getByRole('status')).toHaveTextContent('Done');
    });

    it('takes own icons for a pending and a running request', () => {
        const statuses = {
            pending: { icon: <i data-testid="pending" /> },
            running: { icon: <i data-testid="running" /> },
        };
        const { container, rerender } = render(
            <ActionRequest title="Send it?" icon="email" statuses={statuses} />
        );
        expect(screen.getByTestId('pending')).toBeInTheDocument();
        expect(container.querySelector('.grauity-icon-email')).toBeNull();

        rerender(
            <ActionRequest
                title="Send it?"
                status="running"
                statuses={statuses}
            />
        );
        expect(screen.getByTestId('running')).toBeInTheDocument();
    });

    it('takes an own color for a pending request', () => {
        const getTile = (color?: ComponentColor) => {
            const { container } = render(
                <ActionRequest
                    title="Send it?"
                    statuses={{ pending: { color } }}
                />
            );
            return getCssValue(
                container.querySelector('[data-slot="icon-tile"]'),
                'background'
            );
        };
        expect(getTile('warning')).toContain('warning');
        expect(getTile()).toContain('brand');
    });

    it('shows no mark when the icon of a status is null', () => {
        const { container } = render(
            <ActionRequest
                title="Send it?"
                status="running"
                statuses={{ running: { icon: null } }}
            />
        );
        expect(
            container.querySelector('[data-slot="action-request-mark"]')
        ).toBeNull();
    });

    it('asks for a hold when approveMode is hold', () => {
        jest.useFakeTimers();
        const onApprove = jest.fn();
        render(
            <ActionRequest
                title="Delete it?"
                approveMode="hold"
                holdDuration={500}
                onApprove={onApprove}
            />
        );
        const button = screen.getByRole('button', { name: 'Allow' });
        fireEvent.click(button, { detail: 1 });
        expect(onApprove).not.toHaveBeenCalled();
        fireEvent(
            button,
            new MouseEvent('pointerdown', { bubbles: true, button: 0 })
        );
        act(() => {
            jest.advanceTimersByTime(500);
        });
        expect(onApprove).toHaveBeenCalledWith({ shouldRemember: false });
        jest.useRealTimers();
    });
});
