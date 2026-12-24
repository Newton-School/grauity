import React from 'react';

const KbdGlyph = ({ path }: { path: string }) => (
    <svg
        viewBox="0 0 16 16"
        width="1.15em"
        height="1.15em"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
    >
        <path d={path} />
    </svg>
);

export default KbdGlyph;
