import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    ELEVATIONS,
    focusRing,
    media,
    popIn,
    radius,
    raisedSurface,
    SURFACES,
    toMotionTime,
} from '../../foundations';
import Chip from '../Chip';
import { MEDALS, PODIUM_HEIGHTS } from './constants';

const HEADER_HEIGHT = '40px';
const SECONDARY = 'var(--text-emphasis-secondary-default, #5b6271)';

export const StyledLeaderboard = styled.div`
    ${raisedSurface}
    overflow: hidden;
    border-radius: ${radius(12)};
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: var(--line-height-20px, 20px);
`;

export const StyledScroll = styled.div<{ $maxHeight?: string }>`
    max-height: ${({ $maxHeight }) => $maxHeight || 'none'};
    overflow: auto;
    outline: none;

    &:focus-visible {
        ${focusRing}
        outline-offset: -3px;
        border-radius: ${radius(12)};
    }
`;

export const StyledTable = styled.table`
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font: inherit;
    text-align: left;

    & > tbody:first-child > tr:first-child > * {
        border-top: 0;
    }
`;

export const StyledColumnHeader = styled.th<{ $isEnd?: boolean }>`
    position: sticky;
    top: 0;
    z-index: 2;
    box-sizing: border-box;
    height: ${HEADER_HEIGHT};
    padding: 0 var(--spacing-12px, 12px);
    background: ${SURFACES.raised};
    backdrop-filter: var(--backdrop-filter, none);
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-500, 500);
    text-align: ${({ $isEnd }) => ($isEnd ? 'right' : 'left')};
    white-space: nowrap;

    &:first-child {
        padding-left: var(--spacing-16px, 16px);
    }

    &:last-child {
        padding-right: var(--spacing-20px, 20px);
    }

    &:nth-child(2) {
        width: 100%;
    }
`;

const cellStyles = css`
    height: 36px;
    padding: var(--spacing-10px, 10px) var(--spacing-12px, 12px);
    border-top: 1px solid ${SURFACES.line};
    font-weight: inherit;
    vertical-align: middle;

    &:first-child {
        padding-left: var(--spacing-16px, 16px);
    }

    &:last-child {
        padding-right: var(--spacing-20px, 20px);
    }
`;

export const StyledCell = styled.td<{ $isEnd?: boolean }>`
    ${cellStyles}
    text-align: ${({ $isEnd }) => ($isEnd ? 'right' : 'left')};
    white-space: nowrap;
`;

export const StyledScoreCell = styled(StyledCell)`
    font-weight: var(--font-weight-550, 550);
`;

export const StyledNameCell = styled.th`
    ${cellStyles}
    width: 100%;
`;

export const StyledRow = styled.tr<{
    $isCurrentUser: boolean;
    $color?: ComponentColor;
    $isClickable?: boolean;
    $showHeader?: boolean;
}>`
    ${({ $isClickable }) =>
        $isClickable &&
        css`
            cursor: pointer;

            ${media.hover} {
                &:hover > * {
                    background: ${SURFACES.sunken};
                }
            }
        `}

    ${({ $isCurrentUser, $color }) =>
        $isCurrentUser &&
        css`
            && {
                position: sticky;
                top: var(--leaderboard-header, ${HEADER_HEIGHT});
                bottom: 0;
                z-index: 1;
            }

            &&,
            && > * {
                background: ${COMPONENT_COLORS[$color].subtle};
                background: ${COMPONENT_COLORS[$color].wash};
            }

            && > :first-child {
                box-shadow: inset 3px 0 0 ${COMPONENT_COLORS[$color].solid};
            }
        `}
`;

const RISE_DELAYS: Record<number, number> = { 3: 0, 2: 150, 1: 300 };

const rise = keyframes`
    from { transform: scaleY(0); }
`;

const shine = keyframes`
    from { transform: translateX(-160%) rotate(24deg); }
    to { transform: translateX(260%) rotate(24deg); }
`;

export const StyledMedal = styled.span<{ $rank: number }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: ${({ $rank }) => MEDALS[$rank].background};
    box-shadow: inset 0 0 0 1px ${({ $rank }) => MEDALS[$rank].ring},
        inset 0 0 0 3px rgba(255, 255, 255, 0.35), ${ELEVATIONS.control};
    color: ${({ $rank }) => MEDALS[$rank].color};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-700, 700);
    line-height: 1;
    vertical-align: middle;
    position: relative;
    overflow: hidden;
    isolation: isolate;

    &::after {
        content: '';
        position: absolute;
        z-index: -1;
        inset: -40% auto -40% 0;
        width: 36%;
        background: rgba(255, 255, 255, 0.72);
        filter: blur(1px);
        transform: translateX(-160%) rotate(24deg);
        animation: ${shine} var(--motion-highlight, 600ms ease-out)
            ${({ $rank }) => toMotionTime(RISE_DELAYS[$rank] + 600)};
    }

    ${media.reducedMotion} {
        &::after {
            display: none;
        }
    }
`;

export const StyledRank = styled.span`
    display: inline-block;
    min-width: 26px;
    color: ${SECONDARY};
    font-weight: var(--font-weight-550, 550);
    text-align: center;
`;

export const StyledPerson = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-12px, 12px);
`;

export const StyledPersonText = styled.div`
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledName = styled.span`
    font-weight: var(--font-weight-550, 550);
`;

export const StyledEntryButton = styled.button`
    margin: calc(-1 * var(--spacing-4px, 4px)) 0;
    padding: var(--spacing-4px, 4px) 0;
    border: 0;
    border-radius: var(--corner-radius-4px, 4px);
    background: none;
    color: inherit;
    font: inherit;
    font-weight: var(--font-weight-550, 550);
    text-align: left;
    cursor: pointer;
    outline: none;

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledRankChip = styled(Chip)`
    display: inline-flex;
    vertical-align: middle;
`;

export const StyledYou = styled(Chip)`
    display: inline-flex;
    margin-left: var(--spacing-8px, 8px);
    vertical-align: middle;
`;

export const StyledDescription = styled.div`
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;

export const StyledEmpty = styled.div`
    padding: var(--spacing-40px, 40px) var(--spacing-16px, 16px);
    color: ${SECONDARY};
    text-align: center;
`;

export const StyledPodium = styled.ol`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: end;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    padding: var(--spacing-24px, 24px) var(--spacing-20px, 20px) 0;
    border-bottom: 1px solid ${SURFACES.line};
    background: ${SURFACES.sunken};
    list-style: none;
`;

export const StyledPodiumPlace = styled.li<{ $rank: number }>`
    display: flex;
    flex-direction: column;
    align-items: center;
    order: ${({ $rank }) => ({ 1: 2, 2: 1, 3: 3 }[$rank])};
    min-width: 0;
    margin: 0;
    text-align: center;

    & > :not(:last-child) {
        animation: ${popIn} var(--motion-mark-enter, 300ms ease-out)
            ${({ $rank }) => toMotionTime(RISE_DELAYS[$rank] + 200)} backwards;
    }

    & > :last-child {
        transform-origin: bottom;
        animation: ${rise} var(--motion-duration-600ms, 600ms)
            ${({ $rank }) => toMotionTime(RISE_DELAYS[$rank])}
            var(--motion-spring-gentle, ease-out) backwards;
    }

    ${media.reducedMotion} {
        & > * {
            animation: none;
        }
    }
`;

export const StyledPodiumAvatar = styled.div`
    position: relative;
    display: inline-flex;
    margin-bottom: var(--spacing-20px, 20px);

    > ${StyledMedal} {
        position: absolute;
        bottom: -14px;
        left: 50%;
        transform: translateX(-50%);
    }
`;

export const StyledPodiumName = styled.div`
    max-width: 100%;
    overflow-wrap: anywhere;
    font-weight: var(--font-weight-550, 550);
`;

export const StyledPodiumScore = styled.div`
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;

export const StyledPodiumStep = styled.div<{ $rank: number }>`
    width: 100%;
    height: ${({ $rank }) => PODIUM_HEIGHTS[$rank]}px;
    margin-top: var(--spacing-12px, 12px);
    border-radius: ${radius(8)} ${radius(8)} 0 0;
    background: linear-gradient(
        ${SURFACES.raised},
        color-mix(in srgb, ${SURFACES.raised} 40%, transparent)
    );
    box-shadow: inset 0 1px 0 ${SURFACES.line}, inset 1px 0 0 ${SURFACES.line},
        inset -1px 0 0 ${SURFACES.line}, ${ELEVATIONS.card};
    overflow: hidden;

    &::before {
        content: '${({ $rank }) => $rank}';
        display: block;
        padding-top: var(--spacing-6px, 6px);
        background: linear-gradient(
            ${SECONDARY},
            transparent ${({ $rank }) => PODIUM_HEIGHTS[$rank] - 4}px
        );
        background-clip: text;
        color: transparent;
        font-size: ${({ $rank }) => PODIUM_HEIGHTS[$rank] - 12}px;
        font-weight: var(--font-weight-700, 700);
        letter-spacing: -0.04em;
        line-height: 1;
        opacity: 0.28;
    }

    ${media.forcedColors} {
        &::before {
            color: CanvasText;
        }
    }
`;
