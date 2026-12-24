import { useCallback, useEffect, useRef, useState } from 'react';

type CopyStatus = 'idle' | 'copied' | 'failed';

const useCopyToClipboard = (resetAfter: number = 2000) => {
    const [status, setStatus] = useState<CopyStatus>('idle');
    const timer = useRef<ReturnType<typeof setTimeout>>();

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = useCallback(
        async (text: string): Promise<boolean> => {
            setStatus((current) => (current === 'failed' ? 'idle' : current));
            let isSuccessful = true;
            try {
                await navigator.clipboard.writeText(text);
            } catch {
                isSuccessful = false;
            }
            setStatus(isSuccessful ? 'copied' : 'failed');
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setStatus('idle'), resetAfter);
            return isSuccessful;
        },
        [resetAfter]
    );

    return {
        isCopied: status === 'copied',
        hasFailed: status === 'failed',
        copy,
    };
};

export default useCopyToClipboard;
