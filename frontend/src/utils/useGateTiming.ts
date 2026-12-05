import { useEffect, useRef, useState } from "react";

export default function useGateTiming(loading : boolean, delay: number = 200, minShow: number = 500) {
    const [visible, setVisible] = useState(false);
    const shownAt = useRef(0);

    useEffect(() => {
        if (loading) {
            if (visible) return;
            const id = setTimeout(() => {
                shownAt.current = Date.now();
                setVisible(true);
            }, delay);
            return () => clearTimeout(id);
        }

        if (visible) {
            const left = Math.max(0, minShow - (Date.now() - shownAt.current));
            const id = setTimeout(() => setVisible(false), left);
            return () => clearTimeout(id);
        }
    }, [loading, visible, delay, minShow]);

    return { showLoader: visible, ready: !loading && !visible };
}