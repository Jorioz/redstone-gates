import React, { useState } from 'react';
import { useMousePos } from '@/app/hooks/useMousePos';

interface WireProps {
    editorRef: React.RefObject<HTMLDivElement | null>;
    scale: number;
    x1: number;
    y1: number;
    x2?: number;
    y2?: number;
}

function Wire({ editorRef, scale, x1, y1, x2, y2 }: WireProps) {
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    useMousePos(editorRef, setMouseX, setMouseY, false);

    const originX = x1;
    const originY = y1;

    //Control Points
    const cp1X = originX + 50;
    const cp1Y = originY;

    const cp2X = originX + (mouseX / scale - originX) * 0.5;
    const cp2Y = mouseY / scale;

    return (
        <svg width='3000' height='3000' xmlns='http://www.w3.org/2000/svg'>
            <path
                d={`M ${originX} ${originY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${mouseX / scale} ${mouseY / scale} `}
                fill='transparent'
                stroke='red'
            />
        </svg>
    );
}

export default Wire;
