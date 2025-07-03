import React, { useEffect } from "react";

export function useMouseUpOutside(
    ref: React.RefObject<HTMLDivElement | null>,
    setIsMouseClicked: React.Dispatch<React.SetStateAction<boolean>>,
    isListening: boolean
) {
    useEffect(() => {
        if (!isListening) return;

        function handleMouseUpOutside(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setIsMouseClicked(false);
                alert("Released Outside");
            }
        }
        document.addEventListener("mouseup", handleMouseUpOutside);
        return () => {
            document.removeEventListener("mouseup", handleMouseUpOutside);
        };
    }, [ref, setIsMouseClicked, isListening]);
}
