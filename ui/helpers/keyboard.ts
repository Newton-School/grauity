import React from 'react';

const IME_KEY_CODE = 229;

export const isComposing = (
    event: React.KeyboardEvent | KeyboardEvent
): boolean => {
    const nativeEvent = 'nativeEvent' in event ? event.nativeEvent : event;
    return nativeEvent.isComposing || nativeEvent.keyCode === IME_KEY_CODE;
};
