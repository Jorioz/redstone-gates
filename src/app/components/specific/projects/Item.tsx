import React, { useRef, useEffect, useContext } from 'react';
import { ProjectContext } from '@/app/projects//project/[id]/page';
import { useMouseUpOutside } from '@/app/hooks/useMouseUpOutside';
import { GateType } from '@/lib/Gates';

interface ItemProps {
    title: GateType;
}

export default function Item({ title }: ItemProps) {
    const itemRef = useRef<HTMLDivElement>(null);
    const projectContext = useContext(ProjectContext);
    const { isMouseClicked, setIsMouseClicked, setClickedItem } =
        projectContext;

    useMouseUpOutside(itemRef, setIsMouseClicked, isMouseClicked);

    return (
        <div
            className='cursor-grab border-2 select-none'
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
