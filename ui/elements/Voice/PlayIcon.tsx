import React from 'react';

import { StyledPlayIcon } from './PlayIcon.styles';

type Segment = [x1: number, y1: number, x2: number, y2: number];

const HALF_LINE = 16;

const PLAY: Segment[] = [
    [8, 5.5, 18.5, 12],
    [8, 5.5, 8, 18.5],
    [8, 18.5, 18.5, 12],
];

const PAUSE: Segment[] = [
    [15.5, 6, 15.5, 18],
    [8.5, 6, 8.5, 18],
    [15.5, 18, 15.5, 6],
];

const getLineStyle = ([x1, y1, x2, y2]: Segment) => {
    const length = Math.hypot(x2 - x1, y2 - y1);
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    return {
        transform: `translate(${(x1 + x2) / 2}px, ${
            (y1 + y2) / 2
        }px) rotate(${angle.toFixed(2)}deg)`,
        strokeDasharray: `${length.toFixed(2)} 100`,
        strokeDashoffset: (length / 2 - HALF_LINE).toFixed(2),
    };
};

const PLAY_STYLES = PLAY.map(getLineStyle);

const PAUSE_STYLES = PAUSE.map(getLineStyle);

interface PlayIconProps {
    isPlaying: boolean;
    size?: number;
    strokeWidth?: number;
}

const PlayIcon = ({ isPlaying, size = 20, strokeWidth = 2 }: PlayIconProps) => (
    <StyledPlayIcon
        data-icon={isPlaying ? 'pause' : 'play'}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        strokeWidth={strokeWidth}
        aria-hidden="true"
    >
        {(isPlaying ? PAUSE_STYLES : PLAY_STYLES).map((style, index) => (
            <line
                key={['first', 'middle', 'last'][index]}
                x1={-HALF_LINE}
                x2={HALF_LINE}
                y1={0}
                y2={0}
                style={style}
            />
        ))}
    </StyledPlayIcon>
);

export default PlayIcon;
