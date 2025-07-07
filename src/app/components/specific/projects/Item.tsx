import React, { useRef, useEffect, useContext } from "react";
import { ProjectContext } from "@/app/projects/[project]/page";
import { useMouseUpOutside } from "@/app/hooks/useMouseUpOutside";

interface ItemProps {
    title: string;
}

export default function Item({ title }: ItemProps) {
    const itemRef = useRef<HTMLDivElement>(null);
    const projectContext = useContext(ProjectContext);
    const { isMouseClicked, setIsMouseClicked, setClickedItem } =
        projectContext;

    useMouseUpOutside(itemRef, setIsMouseClicked, isMouseClicked);

    return (
        <div
            className="border-2 cursor-grab select-none"
            ref={itemRef}
            onMouseDown={() => {
                setIsMouseClicked(true);
                setClickedItem(title);
            }}
            onMouseUp={() => {
                setIsMouseClicked(false);
                setClickedItem(null);
            }}
        >
            {title}
        </div>
    );
}
