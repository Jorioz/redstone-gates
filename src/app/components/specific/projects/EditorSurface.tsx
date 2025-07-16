'use client';
import React, { useState, useContext, useEffect, useRef } from 'react';
import { useMousePos } from '@/app/hooks/useMousePos';
import { ProjectContext } from '@/app/projects/project/[id]/page';
import GateItem from './GateItem';
import { createGate } from '@/lib/GateFactory';
import { GateType } from '@/lib/Gates';
import { Graph } from '@/lib/Graph';

export default function EditorSurface() {
    const editorRef = useRef<HTMLDivElement>(null);
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const [isFocused, setIsFocused] = useState(false);
    const [prevClickedItem, setPrevClickedItem] = useState<string | null>(null);
    const [gatePositions, setGatePositions] = useState<
        Map<number, { x: number; y: number; gateType: GateType }>
    >(new Map());
    const [cursorType, setCursorType] = useState('cursor-default');

    const projectContext = useContext(ProjectContext);
    const { isMouseClicked, clickedItem, workingProject, setIsMouseClicked } =
        projectContext;

    useMousePos(editorRef, setMouseX, setMouseY, false);

    useEffect(() => {
        // Set focus in bounds
        if (!editorRef.current) return;

        const isWithinBounds =
            mouseX > 0 &&
            mouseX < editorRef.current.clientWidth &&
            mouseY > 0 &&
            mouseY < editorRef.current.clientHeight;

        setIsFocused(isWithinBounds);
    }, [mouseX, mouseY]);

    const handleMouseCursorDown = (event: React.MouseEvent) => {
        event.preventDefault();
        if (isFocused) {
            setCursorType('cursor-move');
        } else {
            setCursorType('cursor-default');
        }
    };

    const handleMouseCursorUp = () => {
        setCursorType('cursor-default');
    };

    useEffect(() => {
        // Drop Gesture for item
        const wasItemClicked = prevClickedItem !== null;
        const isItemDropped = clickedItem === null;
        const isMouseReleased = !isMouseClicked;
        if (
            wasItemClicked &&
            isItemDropped &&
            isMouseReleased &&
            isFocused &&
            workingProject
        ) {
            let newGate;
            switch (prevClickedItem) {
                case GateType.AND:
                    newGate = createGate(
                        GateType.AND,
                        workingProject.projectGraph,
                    );
                    break;
                case GateType.OR:
                    newGate = createGate(
                        GateType.OR,
                        workingProject.projectGraph,
                    );
                    break;
                case GateType.NOT:
                    newGate = createGate(
                        GateType.NOT,
                        workingProject.projectGraph,
                    );
                    break;
                case GateType.NAND:
                    newGate = createGate(
                        GateType.NAND,
                        workingProject.projectGraph,
                    );
                    break;
                case GateType.NOR:
                    newGate = createGate(
                        GateType.NOR,
                        workingProject.projectGraph,
                    );
                    break;
                case GateType.XOR:
                    newGate = createGate(
                        GateType.XOR,
                        workingProject.projectGraph,
                    );
                    break;
                case GateType.XNOR:
                    newGate = createGate(
                        GateType.XNOR,
                        workingProject.projectGraph,
                    );
                    break;
                default:
                    newGate = undefined;
            }

            if (newGate) {
                workingProject.projectGraph.addGate(newGate);
                setGatePositions(
                    (prev) =>
                        new Map(
                            prev.set(newGate.id, {
                                x: mouseX,
                                y: mouseY,
                                gateType: prevClickedItem as GateType,
                            }),
                        ),
                );
                console.log(
                    `Dropped ${prevClickedItem} with ID: ${newGate.id} at position (${mouseX}, ${mouseY})`,
                );
            }
        }
        setPrevClickedItem(clickedItem);
    }, [
        clickedItem,
        isMouseClicked,
        isFocused,
        workingProject,
        mouseX,
        mouseY,
        prevClickedItem,
    ]);

    return (
        <div className='relative h-full w-full'>
            <div
                className={`aspect-square h-auto w-full scale-100 border-2 bg-zinc-950 ${cursorType}`}
                ref={editorRef}
                onMouseDown={handleMouseCursorDown}
                onMouseUp={handleMouseCursorUp}
            >
                <div className='absolute'>
                    <h1>EditorSurface</h1>
                    <h2>xpos: {Math.floor(mouseX)}</h2>
                    <h2>ypos: {Math.floor(mouseY)}</h2>
                    <h2>Focused: {isFocused ? 'True' : 'False'}</h2>
                    <h2>
                        Clicked Item: {clickedItem ? `${clickedItem}` : 'null'}
                    </h2>
                    <h2>isMouseClicked: {isMouseClicked ? 'True' : 'false'}</h2>
                </div>

                <div>
                    {Array.from(gatePositions.entries()).map(
                        ([id, position]) => (
                            <GateItem
                                key={id}
                                x={position.x}
                                y={position.y}
                                gateType={position.gateType}
                            />
                        ),
                    )}
                </div>
            </div>
        </div>
    );
}
