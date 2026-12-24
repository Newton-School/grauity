export const getOffset = (element: HTMLElement, container: HTMLElement) => {
    let left = 0;
    let top = 0;
    let node: HTMLElement | null = element;
    while (node && node !== container) {
        left += node.offsetLeft;
        top += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
    }
    return { left, top };
};

export const getInset = (
    element: HTMLElement,
    container: HTMLElement,
    height: number
) => {
    const { left, top } = getOffset(element, container);
    const right = container.clientWidth - left - element.offsetWidth;
    const bottom = height - top - element.offsetHeight;
    return [top, right, bottom, left] as [number, number, number, number];
};
