"use client";
import React, { useState, useContext, useEffect, useRef } from "react";
import { useMousePos } from "@/app/hooks/useMousePos";
import { ProjectContext } from "@/app/projects/[project]/page";
import GateItem from "./GateItem";
import { createGate } from "@/lib/GateFactory";
import { Gate } from "@/lib/utils/Gates";

export default function EditorSurface() {
    const editorRef = useRef<HTMLDivElement>(null);
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const [isFocused, setIsFocused] = useState(false);
    const [prevClickedItem, setPrevClickedItem] = useState<string | null>(null);
    const [gatePositions, setGatePositions] = useState<
        Map<number, { x: number; y: number }>
    >(new Map());

    const projectContext = useContext(ProjectContext);
    const { isMouseClicked, clickedItem, graph, setGraph } = projectContext;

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

    useEffect(() => {
        // Drop Gesture
        const wasItemClicked = prevClickedItem !== null;
        const isItemDropped = clickedItem === null;
        const isMouseReleased = !isMouseClicked;
        if (
            wasItemClicked &&
            isItemDropped &&
            isMouseReleased &&
            isFocused &&
            graph
        ) {
            let newGate;
            switch (prevClickedItem) {
                case "AND Gate":
                    newGate = createGate(Gate.AND, graph);
                    break;
                case "OR Gate":
                    newGate = createGate(Gate.OR, graph);
                    break;
                case "NOT Gate":
                    newGate = createGate(Gate.NOT, graph);
                    break;
                case "NAND Gate":
                    newGate = createGate(Gate.NAND, graph);
                    break;
                case "NOR Gate":
                    newGate = createGate(Gate.NOR, graph);
                    break;
                case "XOR Gate":
                    newGate = createGate(Gate.XOR, graph);
                    break;
                case "XNOR Gate":
                    newGate = createGate(Gate.XNOR, graph);
                    break;
                default:
                    newGate = undefined;
            }
            if (newGate) {
                graph.addGate(newGate);
                setGatePositions(
                    (prev) =>
                        new Map(prev.set(newGate.id, { x: mouseX, y: mouseY }))
                );
                console.log(
                    `Dropped ${prevClickedItem} with ID: ${newGate.id} at position (${mouseX}, ${mouseY})`
                );
            }
        }
        setPrevClickedItem(clickedItem);
    }, [
        clickedItem,
        isMouseClicked,
        isFocused,
        graph,
        mouseX,
        mouseY,
        prevClickedItem,
    ]);

    const gatesArray = graph ? Array.from(graph.gates.values()) : [];

    return (
        <div className="border-2 w-full relative" ref={editorRef}>
            <div className="absolute">
                <h1>EditorSurface</h1>
                <h2>xpos: {Math.floor(mouseX)}</h2>
                <h2>ypos: {Math.floor(mouseY)}</h2>
                <h2>Focused: {isFocused ? "True" : "False"}</h2>
                <h2>Clicked Item: {clickedItem ? `${clickedItem}` : "null"}</h2>
                <h2>isClickedItem: {isMouseClicked ? "True" : "false"}</h2>
            </div>

            <div>
                {gatesArray.map((gate) => {
                    const position = gatePositions.get(gate.id) || {
                        x: 0,
                        y: 0,
                    };
                    return (
                        <GateItem key={gate.id} x={position.x} y={position.y} />
                    );
                })}
            </div>
        </div>
    );
}
