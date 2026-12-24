import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';

import IconTile from '.';

describe('IconTile', () => {
    it('shows a named icon or an own node', () => {
        const { rerender } = render(
            <IconTile icon="star" data-testid="tile" />
        );
        expect(screen.getByTestId('tile')).not.toBeEmptyDOMElement();
        rerender(
            <IconTile icon={<b>A</b>} size="extra-large" color="purple" />
        );
        expect(screen.getByText('A')).toBeVisible();
    });

    it('renders nothing without an icon', () => {
        const { container } = render(<IconTile icon={null} />);
        expect(container).toBeEmptyDOMElement();
    });
});
