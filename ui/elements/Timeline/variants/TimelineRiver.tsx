import React, { useContext, useRef } from 'react';

import { COMPONENT_COLORS } from '../../../foundations';
import { useTimelineSlot } from '../config';
import { LINE_COLOR } from '../constants';
import TimelineBody from '../TimelineBody';
import { TimelineContext } from '../TimelineContext';
import TimelineNode from '../TimelineNode';
import { TimelineVariantProps } from '../types';
import { getProgressIndex, splitEntry } from '../utils';
import {
    CORNER,
    RIBBON_WIDTH,
    StyledRiver,
    StyledRiverBend,
    StyledRiverContent,
    StyledRiverCorner,
    StyledRiverFlow,
    StyledRiverItem,
    StyledRiverMiddle,
    StyledRiverNode,
    StyledRiverStraight,
    StyledRiverWater,
} from './TimelineRiver.styles';

const CORNER_RADIUS = CORNER - RIBBON_WIDTH / 2;
const CORNER_PATH = `M${
    RIBBON_WIDTH / 2
} 0A${CORNER_RADIUS} ${CORNER_RADIUS} 0 0 0 ${CORNER} ${CORNER_RADIUS}`;

interface RiverWaterProps {
    isRight: boolean;
    hasFlow?: boolean;
    color?: string;
    order?: number;
}

const RiverWater = ({ isRight, hasFlow, color, order }: RiverWaterProps) => {
    const slot = useTimelineSlot();

    return (
        <StyledRiverWater
            {...slot('path')}
            aria-hidden="true"
            $color={color}
            $order={order}
        >
            <StyledRiverStraight $isRight={isRight} />
            <StyledRiverBend $isRight={isRight}>
                <StyledRiverCorner>
                    <path d={CORNER_PATH} />
                </StyledRiverCorner>
                <StyledRiverMiddle />
                <StyledRiverCorner $isEnd>
                    <path d={CORNER_PATH} />
                </StyledRiverCorner>
                {hasFlow && <StyledRiverFlow />}
            </StyledRiverBend>
        </StyledRiverWater>
    );
};

const TimelineRiver = ({ id, entries, ariaLabel }: TimelineVariantProps) => {
    const slot = useTimelineSlot();
    const { size, completedColor } = useContext(TimelineContext);
    const progressIndex = getProgressIndex(entries);
    const firstProgressIndex = useRef(progressIndex);

    return (
        <StyledRiver
            {...slot('list')}
            id={id}
            role="list"
            aria-label={ariaLabel}
        >
            {entries.map((entry, index) => {
                const { body, node, rest } = splitEntry(entry);
                const isRight = index % 2 === 1;
                const isLast = index === entries.length - 1;
                const isFilled = index < progressIndex;
                const order =
                    index < firstProgressIndex.current
                        ? index
                        : index - firstProgressIndex.current;
                const color = COMPONENT_COLORS[completedColor].solid;

                return (
                    <StyledRiverItem
                        aria-current={
                            node.status === 'current' ? 'step' : undefined
                        }
                        {...rest}
                        {...slot('item', rest)}
                        key={entry.entryKey}
                        $isRight={isRight}
                        $isLast={isLast}
                        $color={isFilled ? color : LINE_COLOR}
                    >
                        {!isLast && <RiverWater isRight={isRight} />}
                        {!isLast && isFilled && (
                            <RiverWater
                                isRight={isRight}
                                hasFlow={index === progressIndex - 1}
                                color={color}
                                order={Math.max(order, 0)}
                            />
                        )}
                        <StyledRiverNode
                            {...slot('node')}
                            $isCurrent={node.status === 'current'}
                        >
                            <TimelineNode {...node} />
                        </StyledRiverNode>
                        <StyledRiverContent {...slot('content')}>
                            <TimelineBody {...body} size={size} isBranched />
                        </StyledRiverContent>
                    </StyledRiverItem>
                );
            })}
        </StyledRiver>
    );
};

export default TimelineRiver;
