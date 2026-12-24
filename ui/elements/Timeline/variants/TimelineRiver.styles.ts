import { css, keyframes, styled } from 'styled-components';

import { focusRing, media, settle } from '../../../foundations';
import { StyledTimelineHeader } from '../Timeline.styles';
import { stubFrom } from '../TimelineAttachments.styles';

const NODE_SIZE = 40;
export const RIBBON_WIDTH = 14;
const BEND_HEIGHT = 88;
const BANK = (NODE_SIZE - RIBBON_WIDTH) / 2;
export const CORNER = (BEND_HEIGHT + RIBBON_WIDTH) / 2;
const FLOW_GAP = 48;
const TEXT_GAP = 16;
const SEGMENT_DURATION = 'var(--motion-duration-250ms, 250ms)';
const TRACK_COLOR = 'var(--bg-subtle-track-default, #edeff3)';

const fill = keyframes`
    from { clip-path: inset(0 0 100% 0); }
    to { clip-path: inset(0 0 0 0); }
`;

const flow = keyframes`
    to { transform: translateX(${FLOW_GAP}px); }
`;

export const StyledRiver = styled.ol`
    isolation: isolate;
    box-sizing: border-box;
    max-width: 640px;
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledRiverContent = styled.div`
    min-width: 0;
    max-width: 400px;
    padding-top: ${(NODE_SIZE - 26) / 2}px;
    overflow-wrap: anywhere;
`;

const rightBank = css`
    flex-direction: row-reverse;
    text-align: right;

    ${stubFrom('right', TEXT_GAP + BANK)}
    --timeline-attachments-justify: flex-end;

    ${StyledTimelineHeader} {
        justify-content: flex-end;
    }
`;

export const StyledRiverItem = styled.li<{
    $isRight: boolean;
    $isLast: boolean;
    $color: string;
}>`
    --timeline-branch-color: ${({ $color }) => $color};

    position: relative;
    display: flex;
    gap: ${TEXT_GAP}px;
    min-height: ${NODE_SIZE}px;
    margin: 0;
    padding: 0 0 ${({ $isLast }) => ($isLast ? 0 : BEND_HEIGHT)}px;
    text-align: left;

    ${({ $isRight }) =>
        $isRight ? rightBank : stubFrom('left', TEXT_GAP + BANK)}

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledRiverNode = styled.span<{ $isCurrent: boolean }>`
    position: relative;
    z-index: 2;
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: ${NODE_SIZE}px;
    height: ${NODE_SIZE}px;

    &::before {
        content: '';
        position: absolute;
        inset: 4px;
        border-radius: var(--corner-radius-full, 9999px);
        background: var(--bg-subtle-primary-default, #ffffff);
    }

    & > * {
        position: relative;
    }

    ${({ $isCurrent }) =>
        $isCurrent &&
        css`
            animation: ${settle} var(--motion-release, 400ms ease-out);

            ${media.reducedMotion} {
                animation: none;
            }
        `}
`;

export const StyledRiverWater = styled.span<{
    $color?: string;
    $order?: number;
}>`
    --timeline-water: ${({ $color }) => $color ?? TRACK_COLOR};

    position: absolute;
    z-index: ${({ $color }) => ($color ? 1 : 0)};
    top: ${NODE_SIZE / 2}px;
    right: 0;
    bottom: ${-NODE_SIZE / 2}px;
    left: 0;
    pointer-events: none;

    ${({ $color, $order }) =>
        $color &&
        css`
            animation: ${fill} ${SEGMENT_DURATION} linear
                calc(${$order} * ${SEGMENT_DURATION}) backwards;
        `}

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledRiverStraight = styled.span<{ $isRight: boolean }>`
    position: absolute;
    top: 0;
    bottom: ${BEND_HEIGHT - 1}px;
    ${({ $isRight }) => ($isRight ? 'right' : 'left')}: ${BANK}px;
    width: ${RIBBON_WIDTH}px;
    background: var(--timeline-water);
`;

export const StyledRiverBend = styled.span<{ $isRight: boolean }>`
    position: absolute;
    right: ${BANK}px;
    bottom: 0;
    left: ${BANK}px;
    height: ${BEND_HEIGHT}px;
    transform: ${({ $isRight }) => ($isRight ? 'scaleX(-1)' : 'none')};
`;

export const StyledRiverMiddle = styled.span`
    position: absolute;
    top: ${(BEND_HEIGHT - RIBBON_WIDTH) / 2}px;
    right: ${CORNER - 1}px;
    left: ${CORNER - 1}px;
    height: ${RIBBON_WIDTH}px;
    background: var(--timeline-water);
`;

export const StyledRiverCorner = styled.svg<{ $isEnd?: boolean }>`
    position: absolute;
    ${({ $isEnd }) =>
        $isEnd
            ? 'right: 0; bottom: 0; transform: rotate(180deg);'
            : 'top: 0; left: 0;'}
    width: ${CORNER}px;
    height: ${CORNER}px;
    overflow: visible;
    fill: none;
    stroke: var(--timeline-water);
    stroke-width: ${RIBBON_WIDTH}px;
`;

export const StyledRiverFlow = styled.span`
    position: absolute;
    z-index: 1;
    top: calc(50% - 1px);
    right: ${CORNER}px;
    left: ${CORNER}px;
    height: 2px;
    overflow: hidden;
    mask-image: linear-gradient(
        90deg,
        transparent,
        #000 20%,
        #000 80%,
        transparent
    );

    &::before {
        content: '';
        position: absolute;
        inset: 0 0 0 ${-FLOW_GAP}px;
        background: repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.72) 0 ${FLOW_GAP / 3}px,
            transparent ${FLOW_GAP / 3}px ${FLOW_GAP}px
        );
        animation: ${flow} var(--motion-duration-1600ms, 1600ms) linear infinite;
    }

    ${media.reducedMotion} {
        &::before {
            animation: none;
        }
    }
`;
