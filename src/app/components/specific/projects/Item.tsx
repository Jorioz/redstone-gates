import React, { useRef, useEffect, useContext } from "react";
import { MouseContext } from "@/app/projects/[project]/page";

interface ItemProps {
    title: string;
}

function useMouseUpOutside(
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

export default function Item({ title }: ItemProps) {
    const itemRef = useRef<HTMLDivElement>(null);
    const mouseContext = useContext(MouseContext);
    const { isMouseClicked, setIsMouseClicked } = mouseContext;

    useMouseUpOutside(itemRef, setIsMouseClicked, isMouseClicked);

    return (
        <div
            className="border-2 cursor-grab select-none"
            ref={itemRef}
            onMouseDown={() => setIsMouseClicked(true)}
            onMouseUp={() => setIsMouseClicked(false)}
        >
            {title}
        </div>
    );
}
