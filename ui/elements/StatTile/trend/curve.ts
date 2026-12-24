import { TrendDomain } from '../types';

const TOP = 6;
const BOTTOM = 94;

const round = (value: number) => Math.round(value * 100) / 100;

const getTangents = (values: number[]) => {
    const steps = values.slice(1).map((value, index) => value - values[index]);
    return values.map((_, index) => {
        const before = steps[index - 1];
        const after = steps[index];
        if (before === undefined || after === undefined) {
            return before ?? after;
        }
        return before * after <= 0
            ? 0
            : (2 * before * after) / (before + after);
    });
};

export const getHeight = (value: number, { min, max }: TrendDomain) =>
    max === min
        ? (TOP + BOTTOM) / 2
        : BOTTOM - ((value - min) / (max - min)) * (BOTTOM - TOP);

export const getCurve = (values: number[], domain: TrendDomain) => {
    const width = 100 / (values.length - 1);
    const heights = values.map((value) => getHeight(value, domain));
    const tangents = getTangents(heights);
    const line = heights.reduce((path, y, index) => {
        if (index === 0) {
            return `M0,${round(y)}`;
        }
        const x = index * width;
        const start = heights[index - 1] + tangents[index - 1] / 3;
        const end = y - tangents[index] / 3;
        return `${path} C${round(x - (width * 2) / 3)},${round(start)} ${round(
            x - width / 3
        )},${round(end)} ${round(x)},${round(y)}`;
    }, '');

    return {
        line,
        area: `${line} L100,100 L0,100 Z`,
        points: heights.map((y, index) => ({
            x: round(index * width),
            y: round(y),
        })),
    };
};
