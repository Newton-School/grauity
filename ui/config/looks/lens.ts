const STOPS = [
    [0, 1],
    [0.02, 0.72],
    [0.05, 0.4],
    [0.09, 0.14],
    [0.14, 0],
];

const toHex = (value: number) =>
    Math.round(value).toString(16).padStart(2, '0');

const getStops = (toColor: (channel: string) => string) =>
    [
        ...STOPS.map(([offset, bend]) => [offset, 0.5 + bend / 2]),
        ...STOPS.map(([offset, bend]) => [
            1 - offset,
            0.5 - bend / 2,
        ]).reverse(),
    ]
        .map(
            ([offset, level]) =>
                `<stop offset="${offset}" stop-color="#${toColor(
                    toHex(level * 255)
                )}"/>`
        )
        .join('');

const LENS_MAP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><linearGradient id="x">${getStops(
    (channel) => `${channel}0000`
)}</linearGradient><linearGradient id="y" x2="0" y2="1">${getStops(
    (channel) => `00${channel}00`
)}</linearGradient><path fill="#000" d="M0 0h100v100H0z"/><path fill="url(#x)" d="M0 0h100v100H0z"/><path fill="url(#y)" style="mix-blend-mode:screen" d="M0 0h100v100H0z"/></svg>`;

const toDataUri = (svg: string) =>
    `data:image/svg+xml,${encodeURIComponent(svg).replace(/[()']/g, escape)}`;

export const getLensFilter = (strength: number) =>
    `url("${toDataUri(
        `<svg xmlns="http://www.w3.org/2000/svg"><filter id="lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="${toDataUri(
            LENS_MAP
        )}" preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="${strength}" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`
    )}#lens")`;
