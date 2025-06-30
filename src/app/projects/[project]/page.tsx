"use client";

import React, { useState, createContext } from "react";
import Sidebar from "@/app/components/specific/projects/Sidebar";
import EditorSurface from "@/app/components/specific/projects/EditorSurface";

interface ContextType {
    isMouseHeld: boolean;
    setIsMouseHeld: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Context = React.createContext<ContextType>({
    isMouseHeld: false,
    setIsMouseHeld: () => {},
});

export default function page() {
    const [isMouseHeld, setIsMouseHeld] = useState(false);
    return (
        <div className="w-svw h-svh flex">
            <Context.Provider value={{ isMouseHeld, setIsMouseHeld }}>
                <Sidebar />
                <EditorSurface />
            </Context.Provider>
        </div>
    );
}
