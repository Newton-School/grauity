import { css, styled } from 'styled-components';

import { StyledDivProps } from '../../../common/types';
import Button from '../Button';
import {
    StyledDropdownHeaderProps,
    StyledDropdownItemTextProps,
    StyledDropdownListItemProps,
    StyledDropdownListProps,
    StyledDropdownSearchInputProps,
    StyledDropdownWrapperProps,
} from './types';

export const StyledDropdownWrapper = styled.div<StyledDropdownWrapperProps>`
    font-family: var(--font-family, 'Mona Sans');
    height: 100%;
    width: 100%;
    position: relative;
    display: flex;
    align-items: center;
`;

export const StyledDropdownTriggerWrapper = styled.div<StyledDivProps>`
    width: fit-content;
    height: fit-content;
`;

export const StyledDropdownHeader = styled.div<StyledDropdownHeaderProps>`
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
    height: 100%;
    width: 100%;
    padding: var(--spacing-12px, 12px);
    gap: var(--spacing-8px, 8px);
    background: var(--bg-subtle-primary-default, #ffffff);
    backdrop-filter: var(--backdrop-filter, none);
    border: 1px solid var(--border-subtle-primary-disabled, #edeff3);
    border-radius: var(--corner-radius-8px, 8px);
    cursor: pointer;
    outline: none;
`;

export const StyledDropdownHeaderTitle = styled.div<StyledDivProps>`
    height: 100%;
    display: flex;
    align-items: center;
    font-weight: 600;
    line-height: var(--spacing-14px, 14px);
    text-align: left;
    color: var(--text-emphasis-brand-default, #0673f9);
    overflow: hidden;

    span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
`;

export const StyledDropdownContainer = styled.div<StyledDivProps>`
    box-sizing: border-box;
    max-height: 300px;
    min-width: 200px;
    padding: var(--spacing-8px, 8px);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-4px, 4px);
    align-self: stretch;
    border-radius: var(--corner-radius-12px, 12px);
    border: var(--spacing-1px, 1px) solid
        var(--border-subtle-primary-disabled, #edeff3);
    background: var(--bg-subtle-primary-default, #ffffff);
    box-shadow: var(--spacing-2px, 2px) var(--spacing-4px, 4px)
        var(--spacing-8px, 8px) var(--spacing-0px, 0px) rgba(0, 0, 0, 0.06);
`;

export const StyledDropdownList = styled.div<StyledDropdownListProps>`
    width: 100%;
    overflow-y: auto;
    overflow-x: hidden;
`;

export const StyledDropdownListItem = styled.button<StyledDropdownListItemProps>`
    width: 100%;
    outline: none;
    display: flex;
    align-items: center;
    align-self: stretch;
    padding: var(--spacing-8px, 8px) var(--spacing-4px, 4px);
    gap: var(--spacing-8px, 8px);
    cursor: pointer;
    border-radius: var(--corner-radius-8px, 8px);
    background: var(--bg-subtle-primary-default, #ffffff);
    border: 2px solid transparent;
    overflow: hidden;

    &:hover {
        background: var(--bg-subtle-secondary-default, #f6f7f9);
    }

    &:focus-visible {
        background: var(--bg-subtle-secondary-default, #f6f7f9);
        border: 2px solid var(--border-subtle-brand-default, #61a8ff);
    }

    ${({ autoFocus }) =>
        autoFocus &&
        css`
            &:focus {
                background: var(--bg-subtle-secondary-default, #f6f7f9);
                border: 2px solid var(--border-subtle-brand-default, #61a8ff);
            }
        `}
`;

export const StyledDropdownItemCheckbox = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
`;

export const StyledDropdownItemText = styled.div<StyledDropdownItemTextProps>`
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--spacing-14px, 14px);
    font-weight: 500;
    text-align: left;
    width: calc(100% - 28px);

    ${({ $selected }) =>
        $selected &&
        css`
            color: var(--text-emphasis-brand-default, #0673f9);
        `}

    span {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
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

export const StyledApplyButton = styled(Button)`
    width: 100%;
    outline: none;
`;
