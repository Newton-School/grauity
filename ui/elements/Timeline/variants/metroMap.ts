import { ComponentColor } from '../../../foundations';
import { TimelineEntry, TimelineTrack } from '../types';
import { getTrackIds } from '../utils';

const LANE_WIDTH = 28;
export const LINE_SIZE = 6;
export const LINE_SPACE = 8;
export const BEND_SIZE = 40;

const TRACK_COLORS: ComponentColor[] = [
    'brand',
    'purple',
    'yellow',
    'success',
    'warning',
    'error',
];

export interface MetroTrack extends TimelineTrack {
    color: ComponentColor;
}

export interface MetroSegment {
    track: MetroTrack;
    start: number;
    end: number;
    isTravelled: boolean;
}

export interface MetroRow {
    entry: TimelineEntry;
    tracks: MetroTrack[];
    stationStart: number;
    stationEnd: number;
    segments: MetroSegment[];
}

export interface MetroMap {
    tracks: MetroTrack[];
    rows: MetroRow[];
    width: number;
}

const getTracks = (
    entries: TimelineEntry[],
    tracks: TimelineTrack[] = []
): MetroTrack[] => {
    const known = new Map(tracks.map((track) => [track.id, track]));
    entries.flatMap(getTrackIds).forEach((id) => {
        if (!known.has(id)) {
            known.set(id, { id, label: id });
        }
    });
    if (known.size === 0) {
        known.set('main', { id: 'main', label: null });
    }
    return Array.from(known.values()).map((track, index) => ({
        ...track,
        color: track.color ?? TRACK_COLORS[index % TRACK_COLORS.length],
    }));
};

export const getMetroMap = (
    entries: TimelineEntry[],
    trackList?: TimelineTrack[]
): MetroMap => {
    const tracks = getTracks(entries, trackList);
    const lanes = new Map(
        tracks.map((track, index) => [
            track.id,
            index * LANE_WIDTH + LANE_WIDTH / 2,
        ])
    );
    const stops = entries.map((entry) => {
        const ids = getTrackIds(entry);
        return ids.length > 0 ? ids : [tracks[0].id];
    });
    const getPosition = (trackId: string, row: number) => {
        const place = stops[row].indexOf(trackId);
        return place === -1
            ? lanes.get(trackId)
            : lanes.get(stops[row][0]) + place * LINE_SPACE;
    };
    const hasStatus = entries.some(({ status }) => status);

    const rows = entries.map((entry, row): MetroRow => {
        const segments = tracks.flatMap((track): MetroSegment[] => {
            const visits = stops.flatMap((ids, index) =>
                ids.includes(track.id) ? [index] : []
            );
            const nextVisit = visits.find((visit) => visit > row);
            if (nextVisit === undefined || visits[0] > row) {
                return [];
            }
            const { status } = entries[nextVisit];
            return [
                {
                    track,
                    start: getPosition(track.id, row),
                    end: getPosition(track.id, row + 1),
                    isTravelled:
                        !hasStatus || (!!status && status !== 'pending'),
                },
            ];
        });
        const stationStart = lanes.get(stops[row][0]);
        return {
            entry,
            tracks: stops[row].map((id) =>
                tracks.find((track) => track.id === id)
            ),
            stationStart,
            stationEnd: stationStart + (stops[row].length - 1) * LINE_SPACE,
            segments,
        };
    });

    return { tracks, rows, width: tracks.length * LANE_WIDTH };
};

export const getBendPath = (start: number, end: number) => {
    const distance = Math.abs(end - start);
    if (distance === 0) {
        return `M${start} 0V${BEND_SIZE}`;
    }
    const direction = Math.sign(end - start);
    const slope = Math.min(distance, BEND_SIZE);
    const top = (BEND_SIZE - slope) / 2;
    const corner = Math.min(6, slope / 2);
    return [
        `M${start} 0V${top - corner / 2}`,
        `Q${start} ${top} ${start + (direction * corner * distance) / slope} ${
            top + corner
        }`,
        `L${end - (direction * corner * distance) / slope} ${
            top + slope - corner
        }`,
        `Q${end} ${top + slope} ${end} ${top + slope + corner / 2}`,
        `V${BEND_SIZE}`,
    ].join('');
};
