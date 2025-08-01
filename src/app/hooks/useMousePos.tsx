import React, { useEffect } from 'react';

/**
 * Custom hook to track mouse pos given a html div.
 * @param ref - Div to target
 * @param setMouseX - State setter to update X coord
 * @param setMouseY - State setter to update y coord
 * @param trackOnClick - Bool Flag, if true only tracks when mouse is clicked, if false always tracks (Default: true)
 * @param isMouseClicked - State to track whether mouse is clicked.
 * @param scale - Scale factor of element if any. (Default: 1)
 */

export function useMousePos(
    ref: React.RefObject<HTMLDivElement | null>,
    setMouseX: React.Dispatch<React.SetStateAction<number>>,
    setMouseY: React.Dispatch<React.SetStateAction<number>>,
    trackOnClick: boolean = true,
    isMouseClicked: boolean = false,
    scale: number = 1,
) {
    useEffect(() => {
        if (trackOnClick && !isMouseClicked) return;
        function updatePosition(event: MouseEvent) {
            if (ref.current) {
                const rect = ref.current.getBoundingClientRect();
                const rawX = event.clientX - rect.x;
                const rawY = event.clientY - rect.y;

                const x = rawX / scale;
                const y = rawY / scale;

                setMouseX(x);
                setMouseY(y);
            }
        }
        document.addEventListener('mousedown', updatePosition);
        document.addEventListener('mousemove', updatePosition);
        return () => {
            document.addEventListener('mousedown', updatePosition);
            document.removeEventListener('mousemove', updatePosition);
        };
    }, [ref, setMouseX, setMouseY, isMouseClicked, scale]);
}
