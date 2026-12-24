import React, { useContext, useMemo, useState } from 'react';

import { useTimelineSlot } from '../config';
import TimelineBody from '../TimelineBody';
import { TimelineContext } from '../TimelineContext';
import TimelineNode from '../TimelineNode';
import { TimelineVariantProps } from '../types';
import { splitEntry } from '../utils';
import { BEND_SIZE, getBendPath, getMetroMap } from './metroMap';
import {
    StyledMetro,
    StyledMetroBend,
    StyledMetroBends,
    StyledMetroContent,
    StyledMetroItem,
    StyledMetroLegend,
    StyledMetroLine,
    StyledMetroLines,
    StyledMetroStation,
    StyledMetroStop,
    StyledMetroTrack,
} from './TimelineMetro.styles';

const TimelineMetro = ({
    id,
    entries,
    tracks: trackList,
    ariaLabel,
}: TimelineVariantProps) => {
    const slot = useTimelineSlot();
    const { size } = useContext(TimelineContext);
    const [focusedTrack, setFocusedTrack] = useState<string>();
    const { tracks, rows, width } = useMemo(
        () => getMetroMap(entries, trackList),
        [entries, trackList]
    );
    const isDimmed = (...ids: string[]) =>
        focusedTrack !== undefined && !ids.includes(focusedTrack);

    return (
        <>
            {tracks.length > 1 && (
                <StyledMetroLegend {...slot('legend')}>
                    {tracks.map((track) => (
                        <StyledMetroTrack
                            key={track.id}
                            type="button"
                            aria-pressed={focusedTrack === track.id}
                            onClick={() =>
                                setFocusedTrack(
                                    focusedTrack === track.id
                                        ? undefined
                                        : track.id
                                )
                            }
                            $color={track.color}
                        >
                            {track.label}
                        </StyledMetroTrack>
                    ))}
                </StyledMetroLegend>
            )}
            <StyledMetro
                {...slot('list')}
                id={id}
                role="list"
                aria-label={ariaLabel}
            >
                {rows.map((row) => {
                    const { body, node, rest } = splitEntry(row.entry);
                    const isRowDimmed = isDimmed(
                        ...row.tracks.map((track) => track.id)
                    );
                    return (
                        <StyledMetroItem
                            aria-current={
                                node.status === 'current' ? 'step' : undefined
                            }
                            {...rest}
                            {...slot('item', rest)}
                            key={row.entry.entryKey}
                            $gutter={width}
                        >
                            <StyledMetroLines
                                {...slot('path')}
                                aria-hidden="true"
                                $width={width}
                            >
                                {row.segments.map((segment) => (
                                    <StyledMetroLine
                                        key={segment.track.id}
                                        $color={segment.track.color}
                                        $isTravelled={segment.isTravelled}
                                        $position={segment.start}
                                        $isDimmed={isDimmed(segment.track.id)}
                                    />
                                ))}
                                {row.segments.length > 0 && (
                                    <StyledMetroBends
                                        width={width}
                                        height={BEND_SIZE}
                                    >
                                        {row.segments.map((segment) => (
                                            <StyledMetroBend
                                                key={segment.track.id}
                                                d={getBendPath(
                                                    segment.start,
                                                    segment.end
                                                )}
                                                $color={segment.track.color}
                                                $isTravelled={
                                                    segment.isTravelled
                                                }
                                                $isDimmed={isDimmed(
                                                    segment.track.id
                                                )}
                                            />
                                        ))}
                                    </StyledMetroBends>
                                )}
                            </StyledMetroLines>
                            <StyledMetroStop
                                $position={row.stationStart}
                                $isDimmed={isRowDimmed}
                            >
                                <TimelineNode
                                    {...node}
                                    marker={
                                        node.marker ?? (
                                            <StyledMetroStation
                                                {...slot('station')}
                                                aria-hidden="true"
                                                $count={row.tracks.length}
                                                $color={
                                                    node.color ??
                                                    row.tracks[0].color
                                                }
                                                $status={node.status}
                                            />
                                        )
                                    }
                                />
                            </StyledMetroStop>
                            <StyledMetroContent
                                {...slot('content')}
                                $isDimmed={isRowDimmed}
                            >
                                <TimelineBody {...body} size={size} />
                            </StyledMetroContent>
                        </StyledMetroItem>
                    );
                })}
            </StyledMetro>
        </>
    );
};

export default TimelineMetro;
