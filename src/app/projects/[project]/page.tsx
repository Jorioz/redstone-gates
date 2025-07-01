"use client";

import React, { useState, createContext } from "react";
import Sidebar from "@/app/components/specific/projects/Sidebar";
import EditorSurface from "@/app/components/specific/projects/EditorSurface";
import DraggableGate from "@/app/components/specific/projects/DraggableGate";

type MouseContextType = {
    isMouseClicked: boolean;
    setIsMouseClicked: React.Dispatch<React.SetStateAction<boolean>>;
};
export const MouseContext = createContext<MouseContextType>({
    isMouseClicked: false,
    setIsMouseClicked: () => {},
});

export default function page() {
    const [isMouseClicked, setIsMouseClicked] = useState(false);
    return (
        <div className="w-svw h-svh flex">
            <MouseContext.Provider
                value={{ isMouseClicked, setIsMouseClicked }}
            >
                <Sidebar />
                <EditorSurface />
                <DraggableGate />
            </MouseContext.Provider>
        </div>
    );
}
