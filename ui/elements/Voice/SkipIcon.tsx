import React from 'react';

interface SkipIconProps {
    seconds: number;
    isBack: boolean;
}

const SkipIcon = ({ seconds, isBack }: SkipIconProps) => (
    <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
    >
        <g
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform={isBack ? undefined : 'matrix(-1 0 0 1 24 0)'}
        >
            <path d="M12 4.5a8.25 8.25 0 1 1-8.25 8.25" />
            <path d="M14.5 1.75 11.75 4.5l2.75 2.75" />
        </g>
        <text
            x="12"
            y="15.75"
            fill="currentColor"
            fontSize="8"
            fontWeight="700"
            textAnchor="middle"
        >
            {seconds}
        </text>
    </svg>
);

export default SkipIcon;
