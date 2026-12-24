import { useCallback, useEffect, useRef } from 'react';

import { createLevelMeter } from './audio';
import { LevelReader } from './types';

const useAudioLevel = (
    stream?: MediaStream | null,
    getExternalLevel?: LevelReader
): LevelReader => {
    const reader = useRef<LevelReader | null>(null);
    const external = useRef(getExternalLevel);
    external.current = getExternalLevel;

    useEffect(() => {
        if (!stream) {
            return undefined;
        }
        const meter = createLevelMeter(stream);
        reader.current = meter.getLevel;
        return () => {
            reader.current = null;
            meter.close();
        };
    }, [stream]);

    return useCallback(
        () => external.current?.() ?? reader.current?.() ?? 0,
        []
    );
};

export default useAudioLevel;
