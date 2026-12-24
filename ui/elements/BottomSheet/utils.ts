export const getVisibleHeight = (snapPoint: number, viewport: number) =>
    Math.min(snapPoint <= 1 ? snapPoint * viewport : snapPoint, viewport);

export const sortSnapPoints = (snapPoints: number[], viewport: number) =>
    [...snapPoints].sort(
        (a, b) => getVisibleHeight(b, viewport) - getVisibleHeight(a, viewport)
    );

export const getSnapOffsets = (
    snapPoints: number[],
    viewport: number,
    size: number
) =>
    snapPoints.map((snapPoint) =>
        Math.max(Math.round(size - getVisibleHeight(snapPoint, viewport)), 0)
    );

export const getSheetHeight = (snapPoint: number) =>
    snapPoint <= 1 ? `${snapPoint * 100}%` : `min(${snapPoint}px, 100%)`;
