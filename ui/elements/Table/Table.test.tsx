import '@testing-library/jest-dom';

import { render, screen, within } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Table from '.';
import { TableProps } from './types';

describe('Table', () => {
    const columns: TableProps['columns'] = [
        { key: 'col1', display: 'Column 1' },
        { key: 'col2', display: 'Column 2' },
        { key: 'col3', display: 'Column 3' },
    ];

    const rows: TableProps['rows'] = [
        {
            col1: { display: 'Row 1, Cell 1' },
            col2: { display: 'Row 1, Cell 2' },
            col3: { display: 'Row 1, Cell 3' },
        },
        {
            col1: { display: 'Row 2, Cell 1' },
            col2: { display: 'Row 2, Cell 2' },
            col3: { display: 'Row 2, Cell 3' },
        },
    ];

    it('renders table with columns and rows', () => {
        render(<Table columns={columns} rows={rows} />);

        columns.forEach((column) => {
            expect(screen.getByText(column.display)).toBeInTheDocument();
        });

        rows.forEach((row) => {
            Object.values(row).forEach((cell) => {
                expect(
                    screen.getByText(cell.display as string)
                ).toBeInTheDocument();
            });
        });
    });

    it('renders custom cell content using render function', () => {
        const customRows: TableProps['rows'] = [
            {
                col1: { render: () => <span>Custom Cell 1</span> },
                col2: { display: 'Row 1, Cell 2' },
                col3: { display: 'Row 1, Cell 3' },
            },
        ];

        render(<Table columns={columns} rows={customRows} />);

        expect(screen.getByText('Custom Cell 1')).toBeInTheDocument();
    });

    it('applies custom styles and classes', () => {
        render(
            <Table
                columns={columns}
                rows={rows}
                className="custom-class"
                style={{ backgroundColor: 'red' }}
            />
        );

        const tableElement = screen.getByRole('table');
        expect(tableElement).toHaveClass('custom-class');
        expect(tableElement).toHaveStyle('background-color: red');
    });

    it('renders complex rowspan and colspan correctly', () => {
        const complexRows: TableProps['rows'] = [
            {
                col1: { display: 'Row 1, Cell 1', rowSpan: 3 },
                col2: { display: 'Row 1, Cell 2', colSpan: 2 },
            },
            {
                col2: { display: 'Row 2, Cell 2' },
                col3: { display: 'Row 2, Cell 3' },
            },
            {
                col2: { display: 'Row 3, Cell 2' },
                col3: { display: 'Row 3, Cell 3' },
            },
            {
                col1: { display: 'Row 4, Cell 1' },
                col2: { display: 'Row 4, Cell 2' },
                col3: { display: 'Row 4, Cell 3' },
            },
        ];

        render(<Table columns={columns} rows={complexRows} />);

        // Helper function to validate cell attributes
        const validateCell = (
            text: string,
            attributes: Record<string, string> = {}
        ) => {
            const cell = screen.getByText(text);
            expect(cell).toBeInTheDocument();
            Object.entries(attributes).forEach(([attr, value]) => {
                expect(cell).toHaveAttribute(attr, value);
            });
        };

        // Check if the table renders the cells correctly
        validateCell('Row 1, Cell 1', { rowspan: '3' });
        validateCell('Row 1, Cell 2', { colspan: '2' });
        validateCell('Row 2, Cell 2');
        validateCell('Row 2, Cell 3');
        validateCell('Row 3, Cell 2');
        validateCell('Row 3, Cell 3');
        validateCell('Row 4, Cell 1');
        validateCell('Row 4, Cell 2');
        validateCell('Row 4, Cell 3');

        // Check if correct number of rows are rendered
        const renderedRows = screen.getAllByRole('row');
        expect(renderedRows).toHaveLength(5); // Should be 4 body rows + 1 header row rendered

        // Validate header row structure
        expect(renderedRows[0].children).toHaveLength(3); // Header row should have 3 cells

        // Validate body rows structure
        expect(renderedRows[1].children).toHaveLength(2); // First row should have 2 cells
        expect(renderedRows[2].children).toHaveLength(2); // Second row should have 2 cells
        expect(renderedRows[3].children).toHaveLength(2); // Third row should have 2 cells
        expect(renderedRows[4].children).toHaveLength(3); // Fourth row should have 3 cells
    });

    describe('loading', () => {
        it('shows one skeleton row for each data row and is busy', () => {
            render(<Table columns={columns} rows={rows} loading />);
            const table = screen.getByRole('table');
            expect(table).toHaveAttribute('aria-busy', 'true');
            expect(
                screen.getAllByTestId('data-testid-placeholder')
            ).toHaveLength(rows.length * columns.length);
            expect(screen.getByText('Column 1')).toBeInTheDocument();
            expect(screen.queryByText('Row 1, Cell 1')).not.toBeInTheDocument();
        });

        it('shows five skeleton rows, not the empty state, without data', () => {
            render(
                <Table columns={columns} rows={[]} loading emptyState="Empty" />
            );
            expect(
                screen.getAllByTestId('data-testid-placeholder')
            ).toHaveLength(5 * columns.length);
            expect(screen.queryByText('Empty')).not.toBeInTheDocument();
        });

        it('shows the data again when it stops', () => {
            const { rerender } = render(
                <Table columns={columns} rows={rows} loading />
            );
            rerender(<Table columns={columns} rows={rows} />);
            expect(screen.getByRole('table')).not.toHaveAttribute('aria-busy');
            expect(
                screen.queryByTestId('data-testid-placeholder')
            ).not.toBeInTheDocument();
            expect(screen.getByText('Row 1, Cell 1')).toBeInTheDocument();
        });
    });

    describe('emptyState', () => {
        it('fills all columns when there are no rows', () => {
            render(
                <Table
                    columns={[
                        { key: 'a', display: 'A', colSpan: 2 },
                        { key: 'b', display: 'B' },
                    ]}
                    rows={[]}
                    emptyState={<b>No results</b>}
                />
            );
            const cell = screen.getByText('No results').parentElement;
            expect(cell.tagName).toBe('TD');
            expect(cell).toHaveAttribute('colspan', '3');
        });

        it('is hidden when there are rows', () => {
            render(
                <Table columns={columns} rows={rows} emptyState="No results" />
            );
            expect(screen.queryByText('No results')).not.toBeInTheDocument();
        });

        it('leaves the body empty when it is not given', () => {
            const { container } = render(<Table columns={columns} rows={[]} />);
            expect(container.querySelector('tbody').children).toHaveLength(0);
        });
    });

    describe('isScrollable', () => {
        it('puts the table in a region that takes keyboard focus', () => {
            const ref = React.createRef<HTMLTableElement>();
            render(
                <Table
                    ref={ref}
                    columns={columns}
                    rows={rows}
                    isScrollable
                    ariaLabel="Grades"
                    className="grades"
                    style={{ width: '900px' }}
                />
            );
            const region = screen.getByRole('region', { name: 'Grades' });
            const table = within(region).getByRole('table', { name: 'Grades' });
            expect(region).toHaveAttribute('tabindex', '0');
            region.focus();
            expect(region).toHaveFocus();
            expect(ref.current).toBe(table);
            expect(table).toHaveClass('grades');
            expect(table).toHaveStyle('width: 900px');
            expect(region).not.toHaveClass('grades');
        });

        it('has a default name', () => {
            render(<Table columns={columns} rows={rows} isScrollable />);
            expect(
                screen.getByRole('region', { name: 'Scrollable table' })
            ).toBeInTheDocument();
        });

        it('adds no wrapper by default', () => {
            const { container } = render(
                <Table columns={columns} rows={rows} />
            );
            expect(container.firstElementChild.tagName).toBe('TABLE');
            expect(screen.queryByRole('region')).not.toBeInTheDocument();
        });
    });

    it('makes the header cells sticky only with hasStickyHeader', () => {
        const { rerender } = render(<Table columns={columns} rows={rows} />);
        const header = () => screen.getAllByRole('columnheader')[0];
        expect(header()).not.toHaveStyle('position: sticky');
        rerender(<Table columns={columns} rows={rows} hasStickyHeader />);
        expect(header()).toHaveStyle('position: sticky');
    });

    it('marks the header cells as column headers', () => {
        render(<Table columns={columns} rows={rows} />);
        screen.getAllByRole('columnheader').forEach((header) => {
            expect(header).toHaveAttribute('scope', 'col');
        });
    });

    it('keeps the static sub components and forwards the ref', () => {
        const ref = React.createRef<HTMLTableElement>();
        render(<Table ref={ref} columns={columns} rows={rows} />);
        expect(ref.current).toBe(screen.getByRole('table'));
        [
            Table.Table,
            Table.TableBody,
            Table.TableDataCell,
            Table.TableHead,
            Table.TableHeadingCell,
            Table.TableRow,
        ].forEach((component) => expect(component).toBeDefined());
    });

    it('renders on the server', () => {
        expect(
            renderToString(<Table columns={columns} rows={[]} loading />)
        ).toContain('aria-busy="true"');
    });
});
