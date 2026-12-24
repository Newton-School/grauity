import React, { forwardRef, useMemo } from 'react';

import { withDefaultProps } from '../../config';
import Placeholder from '../Placeholder';
import {
    StyledTable,
    StyledTableBody,
    StyledTableDataCell,
    StyledTableEmptyCell,
    StyledTableHead,
    StyledTableHeadingCell,
    StyledTableRow,
    StyledTableScrollContainer,
} from './Table.styles';
import {
    TableComponentProps,
    TableDataCellComponentProps,
    TableHeadComponentProps,
    TableHeadingCellComponentProps,
    TableProps,
    TableRowComponentProps,
} from './types';

const LOADING_ROW_COUNT = 5;

/**
 * A table is a component that is used to display data in a tabular format.
 * It is composed of rows and columns.
 */
const TableBase = forwardRef<HTMLTableElement, TableProps>(
    (
        {
            rows = [],
            columns = [],
            condensed = true,
            striped = false,
            borderAround = true,
            borderWithin = true,
            borderHorizontal = true,
            borderVertical = true,
            className = '',
            style = {},
            capitalizeHeaders = false,
            highlightHeaders = true,
            hoverable = false,
            loading = false,
            emptyState = null,
            scrollable = false,
            stickyHeader = false,
            ariaLabel,
        },
        ref
    ) => {
        const columnMap = useMemo(
            () => Object.fromEntries(columns.map((c) => [c.key, c])),
            [columns]
        );

        const renderLoadingRows = () =>
            Array.from({ length: rows?.length || LOADING_ROW_COUNT }).map(
                (_, rowIndex) => (
                    <StyledTableRow
                        key={`table--loading-row-${rowIndex + 1}`}
                        $condensed={condensed}
                    >
                        {columns?.map((column) => (
                            <StyledTableDataCell
                                key={column.key}
                                colSpan={column.colSpan || 1}
                            >
                                <Placeholder
                                    height="14px"
                                    borderRadius="var(--corner-radius-4px, 4px)"
                                />
                            </StyledTableDataCell>
                        ))}
                    </StyledTableRow>
                )
            );

        const renderEmptyRow = () => (
            <StyledTableRow $condensed={condensed}>
                <StyledTableEmptyCell
                    colSpan={
                        columns?.reduce(
                            (total, column) => total + (column.colSpan || 1),
                            0
                        ) || 1
                    }
                >
                    {emptyState}
                </StyledTableEmptyCell>
            </StyledTableRow>
        );

        const renderRows = () =>
            rows?.map((row, rowIndex) => (
                <StyledTableRow
                    key={`table--row-${rowIndex + 1}`}
                    $condensed={condensed}
                    $hoverable={hoverable}
                >
                    {columns?.map((column) => {
                        const tableCellData = row[column.key];
                        if (!tableCellData) {
                            return null;
                        }
                        return (
                            <StyledTableDataCell
                                key={`table--column-${column.key}--row-${
                                    rowIndex + 1
                                }`}
                                $align={
                                    tableCellData?.align ||
                                    columnMap?.[column.key]?.align ||
                                    'center'
                                }
                                colSpan={tableCellData?.colSpan || 1}
                                rowSpan={tableCellData?.rowSpan || 1}
                                $vAlign={tableCellData?.vAlign || 'middle'}
                            >
                                {tableCellData?.render
                                    ? tableCellData.render(tableCellData)
                                    : tableCellData?.display}
                            </StyledTableDataCell>
                        );
                    })}
                </StyledTableRow>
            ));

        const renderBody = () => {
            if (loading) {
                return renderLoadingRows();
            }
            if (!rows?.length && emptyState) {
                return renderEmptyRow();
            }
            return renderRows();
        };

        const table = (
            <StyledTable
                ref={ref}
                $borderAround={borderAround}
                $borderWithin={borderWithin}
                $borderHorizontal={borderHorizontal}
                $borderVertical={borderVertical}
                $striped={striped}
                $stickyHeader={stickyHeader}
                className={className}
                style={style}
                role="table"
                aria-label={ariaLabel}
                aria-busy={loading || undefined}
            >
                <StyledTableHead
                    $capitalizeHeaders={capitalizeHeaders}
                    $highlightHeaders={highlightHeaders}
                >
                    <StyledTableRow $condensed={condensed}>
                        {columns?.map((column, columnIndex) => (
                            <StyledTableHeadingCell
                                key={
                                    column?.key ||
                                    `table--column-${columnIndex + 1}`
                                }
                                scope="col"
                                $align={column?.align || 'center'}
                                width={column?.width || 'auto'}
                                colSpan={column?.colSpan || 1}
                                rowSpan={column?.rowSpan || 1}
                            >
                                {column.display}
                            </StyledTableHeadingCell>
                        ))}
                    </StyledTableRow>
                </StyledTableHead>

                <StyledTableBody>{renderBody()}</StyledTableBody>
            </StyledTable>
        );

        if (!scrollable) {
            return table;
        }

        return (
            <StyledTableScrollContainer
                role="region"
                aria-label={ariaLabel || 'Scrollable table'}
                tabIndex={0}
            >
                {table}
            </StyledTableScrollContainer>
        );
    }
);

TableBase.displayName = 'Table';

const TableRoot = forwardRef<HTMLTableElement, TableComponentProps>(
    (
        {
            borderAround,
            borderWithin,
            borderHorizontal,
            borderVertical,
            striped,
            ...props
        },
        ref
    ) => (
        <StyledTable
            ref={ref}
            $borderAround={borderAround}
            $borderWithin={borderWithin}
            $borderHorizontal={borderHorizontal}
            $borderVertical={borderVertical}
            $striped={striped}
            {...props}
        />
    )
);

const TableBody = forwardRef<
    HTMLTableSectionElement,
    React.ComponentProps<typeof StyledTableBody>
>(({ children, ...props }, ref) => (
    <StyledTableBody ref={ref} {...props}>
        {children}
    </StyledTableBody>
));

const TableDataCell = forwardRef<
    HTMLTableCellElement,
    TableDataCellComponentProps
>(({ align, vAlign, flexAlign, colSpan, rowSpan, ...props }, ref) => (
    <StyledTableDataCell
        ref={ref}
        $align={align}
        $vAlign={vAlign}
        $flexAlign={flexAlign}
        colSpan={colSpan}
        rowSpan={rowSpan}
        {...props}
    />
));

const TableHead = forwardRef<HTMLTableSectionElement, TableHeadComponentProps>(
    ({ capitalizeHeaders, highlightHeaders, ...props }, ref) => (
        <StyledTableHead
            ref={ref}
            $capitalizeHeaders={capitalizeHeaders}
            $highlightHeaders={highlightHeaders}
            {...props}
        />
    )
);

const TableHeadingCell = forwardRef<
    HTMLTableCellElement,
    TableHeadingCellComponentProps
>(({ align, width, colSpan, rowSpan, ...props }, ref) => (
    <StyledTableHeadingCell
        ref={ref}
        $align={align}
        width={width}
        colSpan={colSpan}
        rowSpan={rowSpan}
        {...props}
    />
));

const TableRow = forwardRef<HTMLTableRowElement, TableRowComponentProps>(
    ({ condensed, hoverable, ...props }, ref) => (
        <StyledTableRow
            ref={ref}
            $condensed={condensed}
            $hoverable={hoverable}
            {...props}
        />
    )
);

const Table = Object.assign(TableBase, {
    Table: TableRoot,
    TableBody,
    TableDataCell,
    TableHead,
    TableHeadingCell,
    TableRow,
});

export default withDefaultProps('Table', Table);
