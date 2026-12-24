import { css, styled } from 'styled-components';

import { StyledDivProps } from '../../../common/types';
import {
    StyledDropdownSearchInputProps,
    StyledSelectDropdownContainerProps,
    StyledSelectDropdownItemProps,
    StyledSelectDropdownWrapperProps,
} from './types';

export const StyledSelectDropdownWrapper = styled.div<StyledSelectDropdownWrapperProps>`
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
`;

export const StyledSelectDropdownTriggerWrapper = styled.div<StyledDivProps>`
    width: fit-content;
    height: fit-content;
`;

export const StyledSelectDropdownContainer = styled.div<StyledSelectDropdownContainerProps>`
    box-sizing: border-box;
    ${({ $width }) => {
        if ($width) {
            return `
                width: ${$width};
            `;
        }
        return `
            width: max-content;
            max-width: 300px;
        `;
    }}
    max-height: 300px;
    overflow: hidden;
    padding: var(--spacing-8px, 8px);
    font-family: var(--font-family, 'Mona Sans');
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-4px, 4px);
    border-radius: var(--spacing-12px, 12px);
    border: var(--spacing-1px, 1px) solid
        var(--border-subtle-primary-default, #e1e5ea);
    background: var(--bg-subtle-primary-default, #ffffff);
    backdrop-filter: var(--backdrop-filter, none);
    box-shadow: var(--spacing-2px, 2px) var(--spacing-4px, 4px)
        var(--spacing-8px, 8px) var(--spacing-0px, 0px) rgba(0, 0, 0, 0.06);
`;

export const StyledSelectDropdownList = styled.div`
    width: 100%;
    overflow: auto;
`;

export const StyledSelectDropdownItem = styled.div<StyledSelectDropdownItemProps>`
    box-sizing: border-box;
    width: 100%;
    display: flex;
    align-items: center;
    align-self: stretch;
    gap: var(--spacing-8px, 8px);
    padding: var(--spacing-8px, 8px) var(--spacing-4px, 4px);
    border-radius: var(--spacing-4px, 4px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--spacing-14px, 14px);
    font-style: normal;
    font-weight: 500;
    cursor: pointer;

    span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &:hover {
        background: var(--bg-subtle-secondary-default, #f6f7f9);
    }

    ${({ $disabled }) =>
        $disabled &&
        css`
            color: var(--text-emphasis-primary-disabled, #8c95a6);
            cursor: default;
            &:hover {
                background: var(--bg-subtle-primary-default, #ffffff);
            }
        `}
`;

export const StyledDropdownSearchContainer = styled.div`
    box-sizing: border-box;
    width: 100%;
    height: var(--spacing-36px, 36px);
    padding: var(--spacing-12px, 12px);
    display: flex;
    align-items: center;
    align-self: stretch;
    gap: var(--spacing-8px, 8px);
    border-radius: var(--corner-radius-8px, 8px);
    border: var(--spacing-1px, 1px) solid
        var(--border-subtle-primary-disabled, #edeff3);
    background: var(--bg-subtle-primary-default, #ffffff);
    backdrop-filter: var(--backdrop-filter, none);
`;

export const StyledDropdownSearchInput = styled.input<StyledDropdownSearchInputProps>`
    box-sizing: border-box;
    width: 100%;
    outline: none;
    border: none;
    background: var(--bg-subtle-primary-default, #ffffff);
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--spacing-14px, 14px);
    font-style: normal;
    font-weight: 500;
`;
