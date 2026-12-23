import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';

import OverflowIndicator from './OverflowIndicator';

describe('OverflowIndicator', () => {
    const start = new Date(2024, 4, 15, 9);
    const renderIndicator = () =>
        render(
            <OverflowIndicator
                text="+2 more"
                events={[{ id: 1, title: 'Standup', start, end: start }]}
                eventRenderer={(event: any) => <p>{event.title}</p>}
                triggerRef={createRef<HTMLDivElement>()}
                onPopOverClose={jest.fn()}
            />
        );

    it.each(['Enter', ' '])('opens the list with the key "%s"', (key) => {
        renderIndicator();
        const indicator = screen.getByRole('button', { name: '+2 more' });
        expect(indicator).toHaveAttribute('tabindex', '0');
        expect(indicator).toHaveAttribute('aria-expanded', 'false');
        fireEvent.keyDown(indicator, { key: 'a' });
        expect(screen.queryByText('Standup')).not.toBeInTheDocument();
        expect(fireEvent.keyDown(indicator, { key })).toBe(false);
        expect(screen.getByText('Standup')).toBeInTheDocument();
        expect(indicator).toHaveAttribute('aria-expanded', 'true');
    });

    it('opens the list with a click', () => {
        renderIndicator();
        fireEvent.click(screen.getByText('+2 more'));
        expect(screen.getByText('Standup')).toBeInTheDocument();
    });
});
