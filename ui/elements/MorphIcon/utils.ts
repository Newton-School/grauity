import { HALF_LINE } from './constants';
import { Segment } from './types';

const round = (value: number) => Math.round(value * 1000) / 1000;

const getNearestAngle = (angle: number, previous: number) =>
    angle + 180 * Math.round((previous - angle) / 180);

export const getLine = (
    [x1, y1, x2, y2]: Segment,
    previousAngle: number | null
) => {
    const length = Math.hypot(x2 - x1, y2 - y1);
    const direction = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    const target = length === 0 ? previousAngle ?? 0 : direction;
    const angle =
        previousAngle === null
            ? target
            : getNearestAngle(target, previousAngle);

    return {
        angle,
        style: {
            transform: `translate(${round((x1 + x2) / 2)}px, ${round(
                (y1 + y2) / 2
            )}px) rotate(${round(angle)}deg)`,
            strokeDasharray: `${Math.max(round(length), 0.01)} 100`,
            strokeDashoffset: round(length / 2 - HALF_LINE),
        },
    };
};
