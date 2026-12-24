import { WaveformVariant } from './types';

export interface Mark {
    x: number;
    level: number;
}

const round = (value: number) => Math.round(value * 100) / 100;

const getBars = (marks: Mark[], height: number, barWidth: number) =>
    marks
        .map(({ x, level }) => {
            const length = Math.max(0.01, level * (height - barWidth));
            return `M${round(x)},${round((height - length) / 2)}v${round(
                length
            )}`;
        })
        .join('');

const getBaseline = (marks: Mark[], height: number, barWidth: number) =>
    marks
        .map(({ x, level }) => {
            const length = Math.max(0.01, level * (height - barWidth));
            return `M${round(x)},${round(height - barWidth / 2)}v${-round(
                length
            )}`;
        })
        .join('');

const getCurve = (points: [number, number][]) =>
    points
        .slice(1)
        .map(([x, y], index) => {
            const [previousX, previousY] = points[index];
            return `Q${round(previousX)},${round(previousY)} ${round(
                (previousX + x) / 2
            )},${round((previousY + y) / 2)}`;
        })
        .join('');

const getRibbon = (marks: Mark[], height: number) => {
    if (marks.length < 2) {
        return '';
    }
    const middle = height / 2;
    const first = marks[0].x;
    const last = marks[marks.length - 1].x;
    const getPoints = (direction: 1 | -1): [number, number][] => [
        [first, middle],
        ...marks.map(({ x, level }): [number, number] => [
            x,
            middle + direction * Math.max(1, level * (middle - 1)),
        ]),
        [last, middle],
    ];
    return `M${round(first)},${middle}${getCurve(getPoints(-1))}L${round(
        last
    )},${middle}${getCurve(getPoints(1).reverse())}Z`;
};

export const getWavePath = (
    variant: WaveformVariant,
    marks: Mark[],
    height: number,
    barWidth: number
) => {
    const ordered =
        marks.length > 1 && marks[0].x > marks[marks.length - 1].x
            ? [...marks].reverse()
            : marks;
    switch (variant) {
        case 'ribbon':
            return getRibbon(ordered, height);
        case 'baseline':
            return getBaseline(ordered, height, barWidth);
        default:
            return getBars(ordered, height, barWidth);
    }
};

export const getSwell = (distance: number, reach: number) =>
    Math.exp(-((distance / reach) ** 2));
