import React, { useRef, useEffect, useContext } from "react";
import { MouseContext } from "@/app/projects/[project]/page";
import { useMouseUpOutside } from "@/app/hooks/useMouseUpOutside";

interface ItemProps {
    title: string;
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
