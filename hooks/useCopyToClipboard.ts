import { useCallback, useEffect, useRef, useState } from 'react';

const useCopyToClipboard = (resetAfter: number = 2000) => {
    const [isCopied, setIsCopied] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout>>();

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = useCallback(
        async (text: string): Promise<boolean> => {
            try {
                await navigator.clipboard.writeText(text);
            } catch {
                return false;
            }
            setIsCopied(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setIsCopied(false), resetAfter);
            return true;
        },
        [resetAfter]
    );

    return { isCopied, copy };
};

export default useCopyToClipboard;
