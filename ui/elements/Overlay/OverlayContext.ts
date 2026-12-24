import { createContext, RefObject } from 'react';

export interface OverlayLayer {
    overlayRef: RefObject<HTMLElement>;
    focusRef?: RefObject<HTMLElement>;
    nestedLayers: Set<OverlayLayer>;
    isMounted: boolean;
}

export const hasFocusInLayer = ({
    overlayRef,
    nestedLayers,
}: OverlayLayer): boolean =>
    !!overlayRef.current?.contains(document.activeElement) ||
    Array.from(nestedLayers).some(hasFocusInLayer);

const OverlayContext = createContext<OverlayLayer | null>(null);

export default OverlayContext;
