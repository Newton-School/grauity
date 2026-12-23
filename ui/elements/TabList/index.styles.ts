import { css, styled } from 'styled-components';

import { media } from '../../foundations';
import { TAB_LIST_VARIANT_STYLES_MAPPING } from './constants';
import { StyledTabListProps } from './types';

export const StyledTabList = styled.div<StyledTabListProps>`
    display: flex;
    position: relative;
    white-space: nowrap;

    ${({ $variant }) => css`
        ${TAB_LIST_VARIANT_STYLES_MAPPING[$variant]}
    `};

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default);
    }

    ${({ $isOverflowing }) =>
        $isOverflowing &&
        css`
            overflow-x: auto;
            overflow-y: hidden;
            scrollbar-width: none;
            scroll-behavior: smooth;

            &::-webkit-scrollbar {
                display: none;
            }

            [role='tab']:focus-visible {
                outline-offset: -3px;
            }

            .ns-tab-indicator {
                bottom: 0;
            }

            ${media.reducedMotion} {
                scroll-behavior: auto;
            }
        `}
`;

export const StyledTabListIndicator = styled.span`
    position: absolute;
    bottom: -1px;
    height: 2px;
    background-color: var(--text-emphasis-brand-default, #0673f9);
    transition: left var(--motion-duration-300ms, 300ms) ease,
        width var(--motion-duration-300ms, 300ms) ease;
    z-index: 1;

    ${media.reducedMotion} {
        transition: none;
    }
`;
