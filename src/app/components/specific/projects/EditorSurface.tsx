"use client";
import React, { useState, useContext, useEffect, useRef } from "react";
import { useMousePos } from "@/app/hooks/useMousePos";
import { ProjectContext } from "@/app/projects/[project]/page";

export default function EditorSurface() {
    const editorRef = useRef<HTMLDivElement>(null);
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const [isFocused, setIsFocused] = useState(false);
    const projectContext = useContext(ProjectContext);
    const { isMouseClicked, clickedItem } = projectContext;

    useMousePos(editorRef, setMouseX, setMouseY, false);

    useEffect(() => {
        if (!editorRef.current) return;

        const isWithinBounds =
            mouseX > 0 &&
            mouseX < editorRef.current.clientWidth &&
            mouseY > 0 &&
            mouseY < editorRef.current.clientHeight;

        setIsFocused(isWithinBounds);
    }, [mouseX, mouseY]);

    return (
        <div className="border-2 w-full" ref={editorRef}>
            <h1>EditorSurface</h1>
            <h2>xpos: {Math.floor(mouseX)}</h2>
            <h2>ypos: {Math.floor(mouseY)}</h2>
            <h2>Focused: {isFocused ? "True" : "False"}</h2>
            <h2>Clicked Item: {clickedItem ? `${clickedItem}` : "null"}</h2>
            <h2>isClickedItem: {isMouseClicked ? "True" : "false"}</h2>
        </div>
    );
}
