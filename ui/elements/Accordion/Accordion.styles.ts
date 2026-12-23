import { css, styled } from 'styled-components';

import { StyledDivProps } from '../../../common/types';
import {
    StyledAccordionContentProps,
    StyledAccordionHeaderProps,
} from './types';

export const StyledAccordionHeader = styled.div<StyledAccordionHeaderProps>`
    display: flex;
    justify-content: space-between;
    cursor: pointer;
    padding: 8px;
    align-items: center;
    background-color: ${({ $headerBackgroundColor }) => $headerBackgroundColor};
    font-family: var(--font-family, 'Mona Sans');
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 160%;
    letter-spacing: 0.1px;

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
        outline-offset: -3px;
    }

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            cursor: not-allowed;
            color: var(--text-emphasis-primary-disabled, #8c95a6);
        `}
`;

export const StyledAccordionHeaderSuffix = styled.div`
    display: flex;
    align-items: center;
`;

export const StyledAccordionContent = styled.div<StyledAccordionContentProps>`
    overflow: hidden;
    background-color: ${({ $contentBackgroundColor }) =>
        $contentBackgroundColor};
    padding: 0px 8px;
    font-size: 12px;
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledAccordionWrapper = styled.div<StyledDivProps>`
    width: 100%;
    border-radius: 4px;
    overflow: hidden;
`;

export const StyledLine = styled.div`
    height: 1px;
    background: var(--bg-subtle-tertiary-default, #edeff3);
`;
