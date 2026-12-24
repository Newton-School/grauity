import { useEffect, useRef, useState } from 'react';

const useProgressChange = (percent: number) => {
    const [change, setChange] = useState({ percent, previous: percent });
    const isMounted = useRef(false);

    if (change.percent !== percent) {
        setChange({ percent, previous: change.percent });
    }

    useEffect(() => {
        isMounted.current = true;
    }, []);

    return {
        previousPercent: change.percent === percent ? change.previous : percent,
        isCompleted:
            isMounted.current && percent >= 100 && change.previous < 100,
    };
};

export default useProgressChange;
