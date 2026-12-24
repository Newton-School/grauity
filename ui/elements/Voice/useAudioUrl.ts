import { useEffect, useLayoutEffect, useState } from 'react';

const useIsomorphicLayoutEffect =
    typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface BlobUrl {
    blob: Blob;
    url: string;
}

const useAudioUrl = (src?: string | Blob) => {
    const [blobUrl, setBlobUrl] = useState<BlobUrl | null>(null);

    useIsomorphicLayoutEffect(() => {
        if (!src || typeof src === 'string') {
            return undefined;
        }
        const url = URL.createObjectURL(src);
        setBlobUrl({ blob: src, url });
        return () => {
            URL.revokeObjectURL(url);
            setBlobUrl(null);
        };
    }, [src]);

    if (typeof src === 'string') {
        return src;
    }
    return blobUrl?.blob === src ? blobUrl?.url : undefined;
};

export default useAudioUrl;
