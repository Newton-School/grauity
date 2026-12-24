/* eslint-disable @typescript-eslint/no-use-before-define */
import { css, styled } from 'styled-components';

import {
    StyledTableComponentProps,
    StyledTableDataCellComponentProps,
    StyledTableHeadComponentProps,
    StyledTableHeadingCellComponentProps,
    StyledTableRowComponentProps,
    TableBodyComponentProps,
} from './types';

export const StyledTableDataCell = styled.td<StyledTableDataCellComponentProps>`
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: 120%;
    letter-spacing: 0.4px;
    padding: var(--spacing-10px, 10px);

    &:last-of-type {
        border-right: none;
    }

    ${({ $align }) => $align && `text-align: ${$align};`}

    ${({ $flexAlign }) =>
        $flexAlign &&
        css`
            display: flex;
            flex-direction: row;
            align-items: ${$flexAlign};
        `}

    ${({ $vAlign }) => $vAlign && `vertical-align: ${$vAlign};`}
`;

export const StyledTableEmptyCell = styled(StyledTableDataCell)`
    && {
        padding: var(--spacing-32px, 32px) var(--spacing-16px, 16px);
        color: var(--text-emphasis-secondary-default, #5b6271);
        font-size: var(--font-size-14px, 14px);
        text-align: center;
    }
`;

export const StyledTableScrollContainer = styled.div`
    --table-sticky-top: calc(-1 * var(--spacing-1px, 1px));

    box-sizing: border-box;
    max-width: 100%;
    max-height: 100%;
    overflow: auto;
    padding: var(--spacing-1px, 1px);
    border-radius: var(--corner-radius-10px, 10px);

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledTableHeadingCell = styled.th<StyledTableHeadingCellComponentProps>`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 120%;
    letter-spacing: 0.4px;
    padding: var(--spacing-10px, 10px);

    ${({ $align }) => `text-align: ${$align};`}
`;

export const StyledTableRow = styled.tr<StyledTableRowComponentProps>`
    background-color: var(--bg-subtle-primary-default, #ffffff);
    backdrop-filter: var(--backdrop-filter, none);

    ${({ $condensed }) =>
        !$condensed &&
        css`
            ${StyledTableDataCell} {
                padding: 18px;
            }
            ${StyledTableHeadingCell} {
                padding: 18px;
            }
        `}

    ${({ $hoverable }) =>
        $hoverable &&
        css`
            &:hover {
                background-color: var(--bg-subtle-secondary-default, #f6f7f9);
            }
        `}

    &:last-of-type ${StyledTableDataCell}:first-of-type {
        border-bottom-left-radius: var(--corner-radius-8px, 8px);
    }

    &:last-of-type ${StyledTableDataCell}:last-of-type {
        border-bottom-right-radius: var(--corner-radius-8px, 8px);
    }
`;

export const StyledTable = styled.table<StyledTableComponentProps>`
    border-collapse: collapse;
    font-size: var(--font-size-12px, 12px);
    width: 100%;
    border-radius: var(--corner-radius-10px, 10px);
    overflow: hidden;
    outline: var(--spacing-1px, 1px) solid
        var(--border-subtle-primary-default, #e1e5ea);
    font-family: var(--font-family, 'Mona Sans');

    ${StyledTableRow}:not(:last-child) {
        border-bottom: var(--spacing-1px, 1px) solid
            var(--border-subtle-primary-default, #e1e5ea);
    }
    ${StyledTableDataCell}:not(:last-child) {
        border-right: var(--spacing-1px, 1px) solid
            var(--border-subtle-primary-default, #e1e5ea);
    }
    ${StyledTableHeadingCell} {
        border-right: var(--spacing-1px, 1px) solid
            var(--border-subtle-primary-default, #e1e5ea);
        border-bottom: var(--spacing-1px, 1px) solid
            var(--border-subtle-primary-default, #e1e5ea);
    }

    ${({ $stickyHeader }) =>
        $stickyHeader &&
        css`
            overflow: visible;
            overflow: clip;

            thead ${StyledTableHeadingCell} {
                position: sticky;
                top: var(--table-sticky-top, 0);
                z-index: 1;
                background: inherit;
                box-shadow: inset 0 -1px 0 var(--border-subtle-primary-default, #e1e5ea);
            }
        `}

    ${({ $borderAround }) =>
        $borderAround === false &&
        css`
            outline: none;
            ${StyledTableDataCell}:last-of-type {
                border-right: none;
            }
        `}

    ${({ $borderHorizontal }) =>
        $borderHorizontal === false &&
        css`
            ${StyledTableRow} {
                border-bottom: none !important;
            }
            ${StyledTableDataCell} {
                border-bottom: none;
            }
            ${StyledTableHeadingCell} {
                border-bottom: none;
            }
        `}

    ${({ $borderVertical }) =>
        $borderVertical === false &&
        css`
            ${StyledTableRow} {
                border-right: none !important;
            }
            ${StyledTableDataCell} {
                border-right: none !important;
            }
            ${StyledTableHeadingCell} {
                border-right: none;
            }
        `}

    ${({ $borderWithin }) =>
        $borderWithin === false &&
        css`
            ${StyledTableRow} {
                border-bottom: none !important;
                border-right: none !important;
            }
            ${StyledTableDataCell} {
                border-bottom: none !important;
                border-right: none !important;
            }
            ${StyledTableHeadingCell} {
                border-bottom: none !important;
                border-right: none !important;
            }
        `}


    ${({ $striped }) =>
        $striped &&
        css`
            ${StyledTableBody} ${StyledTableRow}:nth-child(even) {
                background-color: var(--bg-subtle-secondary-default, #f6f7f9);
            }
        `}
`;

export const StyledTableHead = styled.thead<StyledTableHeadComponentProps>`
    background: var(--bg-subtle-secondary-default, #f6f7f9);

    ${({ $highlightHeaders }) =>
        $highlightHeaders === false &&
        'background: var(--bg-subtle-primary-default, #ffffff);'}

    ${({ $capitalizeHeaders }) =>
        $capitalizeHeaders !== false && 'text-transform: uppercase;'}

    ${StyledTableRow} ${StyledTableHeadingCell}:last-child {
        border-right: none;
    }

    ${StyledTableRow}:first-child ${StyledTableHeadingCell}:first-child {
        border-top-left-radius: var(--corner-radius-8px, 8px);
    }

    ${StyledTableRow}:first-child ${StyledTableHeadingCell}&:last-child {
        border-top-right-radius: var(--corner-radius-8px, 8px);
    }
`;

export const StyledTableBody = styled.tbody<TableBodyComponentProps>`
    background-color: var(--bg-subtle-primary-default, #ffffff);
`;
