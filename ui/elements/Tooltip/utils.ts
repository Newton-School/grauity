import React from 'react';

const REACT_MAJOR_VERSION = Number(React.version.split('.')[0]);

export const getElementRef = (
    element: React.ReactElement<any> | null
): React.Ref<HTMLElement> | undefined =>
    REACT_MAJOR_VERSION >= 19 ? element?.props.ref : (element as any)?.ref;

export const isFocusVisible = (element: Element): boolean => {
    try {
        return element.matches(':focus-visible');
    } catch {
        return true;
    }
};
