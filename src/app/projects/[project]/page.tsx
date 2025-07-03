"use client";

import React, { useState, createContext, useRef, useEffect } from "react";
import Sidebar from "@/app/components/specific/projects/Sidebar";
import EditorSurface from "@/app/components/specific/projects/EditorSurface";
import DraggableGate from "@/app/components/specific/projects/DraggableGate";
import { useMousePos } from "@/app/hooks/useMousePos";

type MouseContextType = {
    isMouseClicked: boolean;
    setIsMouseClicked: React.Dispatch<React.SetStateAction<boolean>>;
    mouseX: number;
    mouseY: number;
    setMouseX: React.Dispatch<React.SetStateAction<number>>;
    setMouseY: React.Dispatch<React.SetStateAction<number>>;
};

export const MouseContext = createContext<MouseContextType>({
    isMouseClicked: false,
    setIsMouseClicked: () => {},
    mouseX: 0,
    mouseY: 0,
    setMouseX: () => {},
    setMouseY: () => {},
});

export default function page() {
    const [isMouseClicked, setIsMouseClicked] = useState(false);
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const pageRef = useRef<HTMLDivElement>(null);

    useMousePos(pageRef, setMouseX, setMouseY, isMouseClicked);

    return (
        <div className="w-svw h-svh flex" ref={pageRef}>
            <MouseContext.Provider
                value={{
                    isMouseClicked,
                    setIsMouseClicked,
                    mouseX,
                    mouseY,
                    setMouseX,
                    setMouseY,
                }}
            >
                <Sidebar />
                <EditorSurface />
                <DraggableGate />
            </MouseContext.Provider>
        </div>
    );
}
