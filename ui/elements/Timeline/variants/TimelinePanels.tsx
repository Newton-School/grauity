import React from 'react';

import { useTimelineSlot } from '../config';
import TimelineBody from '../TimelineBody';
import { TimelineEntry } from '../types';
import { splitEntry } from '../utils';
import {
    StyledTimelinePanel,
    StyledTimelinePanelClip,
    StyledTimelinePanelContent,
    StyledTimelinePanels,
} from './TimelinePanels.styles';

export interface TimelinePanelsProps {
    entries: TimelineEntry[];
    currentIndex: number;
    getPanelProps: (index: number) => React.HTMLAttributes<HTMLElement>;
    className?: string;
}

const TimelinePanels = ({
    entries,
    currentIndex,
    getPanelProps,
    className,
}: TimelinePanelsProps) => {
    const slot = useTimelineSlot();

    return (
        <StyledTimelinePanels {...slot('card', { className })}>
            {entries.map((entry, index) => {
                const { body, rest } = splitEntry(entry);
                return (
                    <StyledTimelinePanel
                        {...(rest as React.HTMLAttributes<HTMLElement>)}
                        {...slot('panel', rest)}
                        {...getPanelProps(index)}
                        key={entry.entryKey}
                        $isActive={index === currentIndex}
                    >
                        <StyledTimelinePanelClip>
                            <StyledTimelinePanelContent>
                                <TimelineBody {...body} />
                            </StyledTimelinePanelContent>
                        </StyledTimelinePanelClip>
                    </StyledTimelinePanel>
                );
            })}
        </StyledTimelinePanels>
    );
};

export default TimelinePanels;
