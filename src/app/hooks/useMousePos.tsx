import React, { useEffect } from "react";

/**
 * Custom hook to track mouse pos given a html div.
 * @param ref - Div to target
 * @param setMouseX - State setter to update X coord
 * @param setMouseY - State setter to update y coord
 * @param isMouseClicked - Bool Flag, will only call hook when mouse clicked (Default: false)
 */

export function useMousePos(
    ref: React.RefObject<HTMLDivElement | null>,
    setMouseX: React.Dispatch<React.SetStateAction<number>>,
    setMouseY: React.Dispatch<React.SetStateAction<number>>,
    isMouseClicked: boolean = false
) {
    useEffect(() => {
        if (!isMouseClicked) return;
        function updatePosition(event: MouseEvent) {
            if (ref.current) {
                const rect = ref.current.getBoundingClientRect();
                const x = event.clientX - rect.x;
                const y = event.clientY - rect.y;

                setMouseX(x);
                setMouseY(y);
            }
        }
        document.addEventListener("mousedown", updatePosition);
        document.addEventListener("mousemove", updatePosition);
        return () => {
            document.addEventListener("mousedown", updatePosition);
            document.removeEventListener("mousemove", updatePosition);
        };
    }, [ref, setMouseX, setMouseY, isMouseClicked]);
}
