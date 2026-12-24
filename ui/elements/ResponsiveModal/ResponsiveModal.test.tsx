import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React, { useEffect, useState } from 'react';

import ResponsiveModal from '.';

const original = window.matchMedia;

const mockScreen = (isSmall: boolean) => {
    window.matchMedia = ((query: string) => ({
        matches: isSmall && query.includes('max-width'),
        media: query,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        addListener: jest.fn(),
        removeListener: jest.fn(),
    })) as unknown as typeof window.matchMedia;
};

describe('ResponsiveModal', () => {
    afterEach(() => {
        window.matchMedia = original;
    });

    it.each([
        ['modal on a wide screen', false],
        ['sheet on a small screen', true],
    ])('shows a %s with the same content and close reasons', (_, isSmall) => {
        mockScreen(isSmall);
        const onCloseWithReason = jest.fn();
        render(
            <ResponsiveModal
                isOpen
                title="Settings"
                description="Change them"
                action={<button type="button">Save</button>}
                onCloseWithReason={onCloseWithReason}
            >
                Body
            </ResponsiveModal>
        );
        expect(screen.getByRole('dialog', { name: 'Settings' })).toBeVisible();
        expect(screen.getByText('Change them')).toBeVisible();
        expect(screen.getByText('Body')).toBeVisible();
        expect(screen.getByRole('button', { name: 'Save' })).toBeVisible();

        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onCloseWithReason).toHaveBeenCalledWith('escape');
    });

    it('mounts its children once and returns focus on a small screen', () => {
        mockScreen(true);
        const onMount = jest.fn();
        const Body = () => {
            useEffect(onMount, []);
            return <button type="button">Inside</button>;
        };
        const Page = () => {
            const [isOpen, setIsOpen] = useState(false);
            return (
                <>
                    <button type="button" onClick={() => setIsOpen(true)}>
                        Open
                    </button>
                    {isOpen && (
                        <ResponsiveModal
                            isOpen
                            title="Settings"
                            onClose={() => setIsOpen(false)}
                        >
                            <Body />
                        </ResponsiveModal>
                    )}
                </>
            );
        };
        render(<Page />);
        const trigger = screen.getByText('Open');
        trigger.focus();
        fireEvent.click(trigger);
        expect(onMount).toHaveBeenCalledTimes(1);
        expect(screen.getByText('Inside')).toHaveFocus();
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(trigger).toHaveFocus();
    });
});
