export const getProgress = (value: number, max: number) => {
    const safeMax = max > 0 ? max : 0;
    const safeValue = Math.min(Math.max(Number(value) || 0, 0), safeMax);

    return {
        percent: safeMax === 0 ? 0 : (safeValue / safeMax) * 100,
        ariaProps: {
            'aria-valuemin': 0,
            'aria-valuemax': safeMax,
            'aria-valuenow': safeValue,
        },
    };
};
