import React from 'react';

import { useControllableState } from '../../../hooks';
import { withDefaultProps } from '../../config';
import Button from '../Button';
import { ICON_BUTTON_SIZE_TO_ICON_SIZE_MAPPING } from '../Button/constants';
import { Icon } from '../Icon';
import {
    StyledPagination,
    StyledPaginationEllipsis,
    StyledPaginationPages,
} from './Pagination.styles';
import { PaginationProps } from './types';

/**
 * The Pagination component allows users to navigate through a range of pages by selecting a specific page
 */
const Pagination = (props: PaginationProps) => {
    const {
        totalPageCount = 0,
        currentPage: currentPageProp,
        defaultCurrentPage = 1,
        onPageChange,
        size = 'small',
        justifyContent = 'space-between',
        buttonVariant = 'secondary',
        buttonColor = 'neutral',
        activeButtonVariant = 'primary',
        activeButtonColor = 'neutral',
        controlButtonVariant = 'secondary',
        controlButtonColor = 'neutral',
        className = '',
    } = props;

    const [currentPage, setCurrentPage] = useControllableState(
        currentPageProp,
        defaultCurrentPage,
        onPageChange
    );

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPageCount) {
            setCurrentPage(currentPage + 1);
        }
    };

    const renderPageButton = (page: number) => {
        const isCurrent = page === currentPage;
        return (
            <Button
                key={page}
                variant={isCurrent ? activeButtonVariant : buttonVariant}
                color={isCurrent ? activeButtonColor : buttonColor}
                onClick={() => setCurrentPage(page)}
                size={size}
                aria-current={isCurrent ? 'page' : undefined}
            >
                {page}
            </Button>
        );
    };

    const renderEllipsis = (key: string) => (
        <StyledPaginationEllipsis
            key={key}
            $size={size}
            aria-hidden="true"
            data-testid="testid-iconbutton"
        >
            <Icon
                name="kebab-horizontal"
                size={ICON_BUTTON_SIZE_TO_ICON_SIZE_MAPPING[size]}
                color="inherit"
            />
        </StyledPaginationEllipsis>
    );

    const renderPaginationItems = () => {
        const maxDisplayedPages = 4;

        if (totalPageCount <= maxDisplayedPages) {
            return Array.from({ length: totalPageCount }).map((_, index) =>
                renderPageButton(index + 1)
            );
        }

        let firstPage;
        let lastPage;
        const showEllipsisBefore = currentPage > 3;
        const showEllipsisAfter = currentPage < totalPageCount - 2;

        if (showEllipsisBefore && showEllipsisAfter) {
            firstPage = currentPage - 1;
            lastPage = currentPage + 1;
        } else if (showEllipsisBefore) {
            firstPage = currentPage - 2;
            lastPage = currentPage + 1;
        } else if (showEllipsisAfter) {
            firstPage = currentPage - 1;
            lastPage = currentPage + 2;
        } else {
            firstPage = currentPage - 2;
            lastPage = currentPage + 2;
        }

        const paginationItems = [];

        if (showEllipsisBefore) {
            paginationItems.push(
                renderPageButton(1),
                renderEllipsis('ellipsis-prev')
            );
        }

        for (let i = firstPage; i <= lastPage; i += 1) {
            if (i >= 1 && i <= totalPageCount) {
                paginationItems.push(renderPageButton(i));
            }
        }

        if (showEllipsisAfter) {
            paginationItems.push(
                renderEllipsis('ellipsis-after'),
                renderPageButton(totalPageCount)
            );
        }

        return paginationItems;
    };

    if (totalPageCount <= 1) {
        return null;
    }

    return (
        <StyledPagination
            as="nav"
            aria-label="Pagination"
            $justifyContent={justifyContent}
            className={className}
        >
            <Button
                variant={controlButtonVariant}
                color={controlButtonColor}
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                icon="chevron-left"
                size={size}
                ariaLabel="Previous"
                data-testid="data-testid-pagination-prev"
            >
                <span className="pagination-button-text">Previous</span>
            </Button>
            <StyledPaginationPages>
                {renderPaginationItems()}
            </StyledPaginationPages>
            <Button
                variant={controlButtonVariant}
                color={controlButtonColor}
                onClick={handleNextPage}
                disabled={currentPage === totalPageCount}
                icon="chevron-right"
                iconPosition="right"
                size={size}
                ariaLabel="Next"
                data-testid="data-testid-pagination-next"
            >
                <span className="pagination-button-text">Next</span>
            </Button>
        </StyledPagination>
    );
};

export default withDefaultProps('Pagination', Pagination);
