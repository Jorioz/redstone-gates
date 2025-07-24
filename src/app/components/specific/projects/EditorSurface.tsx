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
    const [clickOrigin, setClickOrigin] = useState<{
        x: number;
        y: number;
    } | null>(null);
    const [delta, setDelta] = useState<{ x: number; y: number } | null>(null);
    const [cumulativePosition, setCumulativePosition] = useState<{
        x: number;
        y: number;
    }>({ x: 0, y: 0 });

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

    const handleMouseDown = (event: React.MouseEvent) => {
        // capture clicked origin for disp.
        event.preventDefault();
        if (isFocused) {
            setCursorType('cursor-move');
            setClickOrigin({
                x: event.clientX,
                y: event.clientY,
            });
        } else {
            setCursorType('cursor-default');
        }
    };

    const handleMouseUp = () => {
        // save plane position & reset click origin
        if (delta) {
            setCumulativePosition((prev) => ({
                x: prev.x + delta.x,
                y: prev.y + delta.y,
            }));
        }
        setClickOrigin(null);
        setDelta(null);
        setCursorType('cursor-default');
    };

    const handleMouseMove = (event: React.MouseEvent) => {
        // calc displacement
        if (isFocused && clickOrigin) {
            const deltaX = event.clientX - clickOrigin.x;
            const deltaY = event.clientY - clickOrigin.y;

            // Apply constraints directly before setting state
            const PADDING = 100;
            let fixedDelta = { x: deltaX, y: deltaY };

            if (editorRef.current) {
                const editorPos = editorRef.current.getBoundingClientRect();
                const expectedPos = {
                    top: editorPos.top + deltaY - cumulativePosition.y,
                    bottom: editorPos.bottom + deltaY - cumulativePosition.y,
                    left: editorPos.left + deltaX - cumulativePosition.x,
                    right: editorPos.right + deltaX - cumulativePosition.x,
                };

                const topBound = PADDING;
                const bottomBound = window.innerHeight - PADDING;
                const leftBound = PADDING;
                const rightBound = window.innerWidth - PADDING;

                if (expectedPos.top > topBound) {
                    fixedDelta.y = Math.min(
                        deltaY,
                        topBound - editorPos.top + cumulativePosition.y,
                    );
                }
                if (expectedPos.bottom < bottomBound) {
                    fixedDelta.y = Math.max(
                        deltaY,
                        bottomBound - editorPos.bottom + cumulativePosition.y,
                    );
                }
                if (expectedPos.left > leftBound) {
                    fixedDelta.x = Math.min(
                        deltaX,
                        leftBound - editorPos.left + cumulativePosition.x,
                    );
                }
                if (expectedPos.right < rightBound) {
                    fixedDelta.x = Math.max(
                        deltaX,
                        rightBound - editorPos.right + cumulativePosition.x,
                    );
                }
            }

            setDelta(fixedDelta);
        }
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
            <div className='absolute top-10 left-50 font-mono opacity-50'>
                ⊂(◉‿◉)つ
            </div>
            <div
                className={`absolute h-[3000px] w-[3000px] border-2 border-zinc-800 ${cursorType} top-1/2 left-1/2 -translate-1/2 rounded-lg bg-[conic-gradient(#18181b_90deg,_#27272a_90deg_180deg,_#18181b_180deg_270deg,_#27272a_270deg)] bg-[length:60px_60px] bg-top-left bg-repeat`}
                ref={editorRef}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
                style={{
                    transform:
                        clickOrigin && delta
                            ? `translate(${cumulativePosition.x + delta.x}px, ${cumulativePosition.y + delta.y}px)`
                            : `translate(${cumulativePosition.x}px, ${cumulativePosition.y}px)`,
                }}
            >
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
