import { RefObject, useEffect } from 'react';

const toPixels = (value: string) => parseFloat(value) || 0;

const getMaxHeight = (element: HTMLTextAreaElement, maxRows?: number) => {
    if (!maxRows) {
        return Infinity;
    }
    const { lineHeight, paddingTop, paddingBottom } =
        window.getComputedStyle(element);
    return (
        toPixels(lineHeight) * maxRows +
        toPixels(paddingTop) +
        toPixels(paddingBottom)
    );
};

interface AutoResizeOptions {
    isEnabled: boolean;
    value: string;
    rows: number;
    maxRows?: number;
}

export const useAutoResize = (
    ref: RefObject<HTMLTextAreaElement>,
    { isEnabled, value, rows, maxRows }: AutoResizeOptions
) => {
    useEffect(() => {
        const element = ref.current;
        if (!isEnabled || !element) {
            return;
        }
        element.style.height = 'auto';
        const borderHeight = element.offsetHeight - element.clientHeight;
        const contentHeight = Math.min(
            element.scrollHeight,
            getMaxHeight(element, maxRows)
        );
        element.style.height = `${contentHeight + borderHeight}px`;
    }, [ref, isEnabled, value, rows, maxRows]);
};
