import '@testing-library/jest-dom';

import { fireEvent, render, screen, within } from '@testing-library/react';
import React from 'react';

import Pagination from './Pagination';
import { PaginationProps } from './types';

describe('Pagination Component', () => {
    const defaultProps: PaginationProps = {
        totalPageCount: 5,
        defaultCurrentPage: 1,
        onPageChange: jest.fn(),
    };

    it('renders without crashing', () => {
        render(<Pagination {...defaultProps} />);
        expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('calls onPageChange when a page number is clicked', () => {
        render(<Pagination {...defaultProps} />);
        fireEvent.click(screen.getByText('2'));
        expect(defaultProps.onPageChange).toHaveBeenCalledWith(2);
    });

    it('disables the previous button on the first page', () => {
        render(<Pagination {...defaultProps} />);
        expect(
            screen.getByTestId('data-testid-pagination-prev')
        ).toBeDisabled();
    });

    it('disables the next button on the last page', () => {
        render(<Pagination {...defaultProps} defaultCurrentPage={5} />);
        expect(
            screen.getByTestId('data-testid-pagination-next')
        ).toBeDisabled();
    });

    it('calls onPageChange when the next button is clicked', () => {
        render(<Pagination {...defaultProps} />);
        fireEvent.click(screen.getByText('Next'));
        expect(defaultProps.onPageChange).toHaveBeenCalledWith(2);
    });

    it('calls onPageChange when the previous button is clicked', () => {
        render(<Pagination {...defaultProps} defaultCurrentPage={2} />);
        fireEvent.click(screen.getByText('Previous'));
        expect(defaultProps.onPageChange).toHaveBeenCalledWith(1);
    });

    it('renders ellipsis when there are more than 4 pages', () => {
        render(<Pagination {...defaultProps} totalPageCount={10} />);
        expect(screen.getAllByTestId('testid-iconbutton')).toHaveLength(1);
    });

    it('renders the correct number of page buttons', () => {
        render(<Pagination {...defaultProps} totalPageCount={3} />);
        expect(screen.getAllByRole('button')).toHaveLength(5); // 3 page buttons + 2 control buttons
    });

    it('is a named navigation landmark', () => {
        render(<Pagination {...defaultProps} className="pages" />);
        const nav = screen.getByRole('navigation', { name: 'Pagination' });
        expect(nav).toHaveClass('pages');
        expect(
            within(nav).getByRole('button', { name: 'Previous' })
        ).toBeInTheDocument();
        expect(
            within(nav).getByRole('button', { name: 'Next' })
        ).toBeInTheDocument();
    });

    it('marks only the current page', () => {
        render(<Pagination {...defaultProps} />);
        const current = () =>
            screen
                .getAllByRole('button')
                .filter((button) => button.hasAttribute('aria-current'));
        expect(current()).toHaveLength(1);
        expect(current()[0]).toHaveTextContent('1');
        expect(current()[0]).toHaveAttribute('aria-current', 'page');
        fireEvent.click(screen.getByText('2'));
        expect(current()).toHaveLength(1);
        expect(current()[0]).toHaveTextContent('2');
    });

    it('does not let the ellipsis take focus', () => {
        render(
            <Pagination
                {...defaultProps}
                totalPageCount={10}
                defaultCurrentPage={5}
            />
        );
        const ellipses = screen.getAllByTestId('testid-iconbutton');
        expect(ellipses).toHaveLength(2);
        ellipses.forEach((ellipsis) => {
            expect(ellipsis).toHaveAttribute('aria-hidden', 'true');
            expect(ellipsis).not.toHaveAttribute('tabindex');
            expect(ellipsis.tagName).toBe('SPAN');
        });
        expect(
            screen
                .getAllByRole('button')
                .map((button) => button.textContent)
                .filter((text) => /[0-9]/.test(text))
        ).toEqual(['1', '4', '5', '6', '10']);
    });

    it('keeps its own page when it is not controlled', () => {
        const handleChange = jest.fn();
        render(
            <Pagination
                totalPageCount={5}
                defaultCurrentPage={2}
                onPageChange={handleChange}
            />
        );
        fireEvent.click(screen.getByText('Next'));
        fireEvent.click(screen.getByText('Next'));
        expect(handleChange.mock.calls).toEqual([[3], [4]]);
        expect(screen.getByRole('button', { name: '4' })).toHaveAttribute(
            'aria-current',
            'page'
        );
    });

    it('shows the page of the parent when it is controlled', () => {
        const handleChange = jest.fn();
        const { rerender } = render(
            <Pagination
                totalPageCount={5}
                currentPage={2}
                onPageChange={handleChange}
            />
        );
        fireEvent.click(screen.getByText('Next'));
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(3);
        expect(screen.getByRole('button', { name: '2' })).toHaveAttribute(
            'aria-current',
            'page'
        );
        rerender(
            <Pagination
                totalPageCount={5}
                currentPage={5}
                onPageChange={handleChange}
            />
        );
        expect(screen.getByRole('button', { name: '5' })).toHaveAttribute(
            'aria-current',
            'page'
        );
        expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
        expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('renders nothing for one page', () => {
        const { container } = render(
            <Pagination {...defaultProps} totalPageCount={1} />
        );
        expect(container).toBeEmptyDOMElement();
    });
});
