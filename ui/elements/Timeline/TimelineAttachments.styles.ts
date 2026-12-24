import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    fadeInUp,
    focusRing,
    liftOnHover,
    media,
    radius,
    raisedSurface,
    toMotionTime,
} from '../../foundations';
import { LINE_WIDTH, SECONDARY_COLOR } from './constants';

const CARD_GAP = 4;
const LIST_GAP = 8;
const TEXT_GAP = 12;
const STAGGER = 40;
const BRANCH_CORNER = 12;

export const stubFrom = (side: 'left' | 'right', length: number) => css`
    --timeline-branch-length: ${length}px;
    --timeline-branch-left: ${side === 'left' ? `${-length}px` : 'auto'};
    --timeline-branch-right: ${side === 'left' ? 'auto' : `${-length}px`};
    --timeline-branch-width: 0 0 ${LINE_WIDTH}px;
    --timeline-branch-corner: 0;
    --timeline-branch-align: ${side === 'left' ? 'flex-start' : 'flex-end'};
`;

export const branchFrom = (side: 'left' | 'right', length: number) => css`
    --timeline-branch-length: ${length - CARD_GAP}px;
    --timeline-branch-left: ${side === 'left' ? `${-length}px` : 'auto'};
    --timeline-branch-right: ${side === 'left' ? 'auto' : `${-length}px`};
    --timeline-branch-width: ${side === 'left'
        ? `0 0 ${LINE_WIDTH}px ${LINE_WIDTH}px`
        : `0 ${LINE_WIDTH}px ${LINE_WIDTH}px 0`};
    --timeline-branch-corner: ${side === 'left' ? '0 0 0 10px' : '0 0 10px 0'};
    --timeline-branch-align: ${side === 'left' ? 'flex-start' : 'flex-end'};
`;

export const trunk = css`
    position: absolute;
    right: var(--timeline-branch-right);
    left: var(--timeline-branch-left);
    width: ${LINE_WIDTH}px;
    background: var(--timeline-branch-color);
    content: '';
`;

const branchStyles = css`
    flex-direction: column;
    align-items: var(--timeline-branch-align, flex-start);

    & > li::before {
        content: '';
        position: absolute;
        right: var(--timeline-branch-right);
        bottom: calc(50% - ${LINE_WIDTH / 2}px);
        left: var(--timeline-branch-left);
        box-sizing: border-box;
        width: var(--timeline-branch-length);
        height: ${BRANCH_CORNER}px;
        border: 0 solid var(--timeline-branch-color);
        border-width: var(--timeline-branch-width);
        border-radius: var(--timeline-branch-corner);
        transition: border-color var(--motion-progress, 400ms ease);
    }

    & > li::after {
        ${trunk}
        display: var(--timeline-trunk-display, none);
        top: -${TEXT_GAP}px;
        bottom: -${LIST_GAP}px;
    }

    & > li:last-child::after {
        bottom: calc(50% + ${BRANCH_CORNER - LINE_WIDTH}px);
    }
`;

export const StyledAttachments = styled.ul<{ $isBranched: boolean }>`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: var(--timeline-attachments-justify, flex-start);
    gap: ${LIST_GAP}px;
    margin: ${TEXT_GAP}px 0 0;
    padding: 0;
    list-style: none;

    ${({ $isBranched }) => $isBranched && branchStyles}
`;

export const StyledAttachmentItem = styled.li<{ $position: number }>`
    position: relative;
    max-width: 100%;
    margin: 0;
    animation: ${fadeInUp} var(--motion-listitem-enter, 400ms ease-out)
        ${({ $position }) => toMotionTime($position * STAGGER)} backwards;

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledAttachment = styled.div<{ $isAction: boolean }>`
    ${raisedSurface}
    display: flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    box-sizing: border-box;
    max-width: 100%;
    min-height: 36px;
    margin: 0;
    padding: 3px var(--spacing-12px, 12px) 3px 3px;
    border-radius: ${radius(8)};
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: inherit;
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;
    text-align: left;
    text-decoration: none;
    outline: none;

    & > :first-child:last-child,
    & > span:first-child:not([data-tile]) {
        padding-left: 9px;
    }

    ${({ $isAction }) =>
        $isAction &&
        css`
            ${liftOnHover}
            cursor: pointer;

            &:focus-visible {
                ${focusRing}
            }
        `}
`;

export const StyledAttachmentTile = styled.span<{ $color?: ComponentColor }>`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: ${radius(4)};
    ${({ $color }) =>
        $color &&
        css`
            background: ${COMPONENT_COLORS[$color].subtle};
            color: ${COMPONENT_COLORS[$color].text};
        `}

    & > img {
        width: 100%;
        height: 100%;
        border-radius: inherit;
        object-fit: cover;
    }
`;

const oneLine = css`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledAttachmentLabel = styled.span`
    ${oneLine}
`;

export const StyledAttachmentDescription = styled.span`
    ${oneLine}
    flex: 0 1 auto;
    color: ${SECONDARY_COLOR};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
`;

export const StyledMoreAttachments = styled.button`
    display: flex;
    align-items: center;
    height: 28px;
    margin: 0;
    padding: 0 var(--spacing-8px, 8px);
    border: 0;
    border-radius: ${radius(8)};
    background: none;
    color: ${SECONDARY_COLOR};
    font-family: inherit;
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    cursor: pointer;
    outline: none;
    transition: color var(--motion-control-hover, 100ms ease),
        background-color var(--motion-control-hover, 100ms ease);

    ${media.hover} {
        &:hover {
            background: var(--bg-subtle-track-default, #edeff3);
            color: var(--text-emphasis-primary-default, #16191d);
        }
    }

    &:focus-visible {
        ${focusRing}
    }
`;
