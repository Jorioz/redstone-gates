'use client';
import React, { useState, useContext, useEffect, useRef } from 'react';
import { useMousePos } from '@/app/hooks/useMousePos';
import { ProjectContext } from '@/app/projects/project/[id]/page';
import EditorGateInstance from './EditorGateInstance';
import { createGate } from '@/lib/GateFactory';
import { GateType } from '@/lib/Gates';
import { LogicGate } from '@/lib/LogicGate';
import { Graph } from '@/lib/Graph';
import Wire from './Wire';

export default function EditorSurface() {
    const editorRef = useRef<HTMLDivElement>(null);
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const [isFocused, setIsFocused] = useState(false);
    const [prevClickedItem, setPrevClickedItem] = useState<string | null>(null);
    const [gatePositions, setGatePositions] = useState<
        Map<number, { x: number; y: number; gate: LogicGate }>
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
    const [isCollided, setIsCollided] = useState<{
        top: boolean;
        bottom: boolean;
        left: boolean;
        right: boolean;
    }>({
        top: false,
        bottom: false,
        left: false,
        right: false,
    });

    const projectContext = useContext(ProjectContext);
    const {
        isMouseClicked,
        clickedItem,
        workingProject,
        setIsMouseClicked,
        scale,
        setScale,
    } = projectContext;

    useMousePos(editorRef, setMouseX, setMouseY, false, isMouseClicked, scale);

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
        // capture clicked origin for displacement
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
        let deltaX = 0;
        let deltaY = 0;

        if (isFocused && clickOrigin) {
            deltaX = (event.clientX - clickOrigin.x) / scale;
            deltaY = (event.clientY - clickOrigin.y) / scale;
        }

        if (delta) {
            checkBoundaryCollision();
            if (isCollided.top && deltaY > 0) {
                deltaY = delta.y || 0;
            }
            if (isCollided.left && deltaX > 0) {
                deltaX = delta.x || 0;
            }
            if (isCollided.bottom && deltaY < 0) {
                deltaY = delta.y || 0;
            }
            if (isCollided.right && deltaX < 0) {
                deltaX = delta.x || 0;
            }
        }
        setDelta({ x: deltaX, y: deltaY });
    };

    const checkBoundaryCollision = () => {
        if (!editorRef.current || !delta) return;
        const editor = editorRef.current.getBoundingClientRect();
        const PADDING = 100;

        const topBound = PADDING;
        const leftBound = PADDING;
        const bottomBound = window.innerHeight - PADDING;
        const rightBound = window.innerWidth - PADDING;

        if (editor.top >= topBound) {
            setIsCollided((prev) => ({ ...prev, top: true }));
        } else {
            setIsCollided((prev) => ({ ...prev, top: false }));
        }

        if (editor.left >= leftBound) {
            setIsCollided((prev) => ({ ...prev, left: true }));
        } else {
            setIsCollided((prev) => ({ ...prev, left: false }));
        }

        if (editor.bottom <= bottomBound) {
            setIsCollided((prev) => ({ ...prev, bottom: true }));
        } else {
            setIsCollided((prev) => ({ ...prev, bottom: false }));
        }

        if (editor.right <= rightBound) {
            setIsCollided((prev) => ({ ...prev, right: true }));
        } else {
            setIsCollided((prev) => ({ ...prev, right: false }));
        }
    };

    const handleWheel = (event: WheelEvent) => {
        event.preventDefault();
        const scaleVal = 0.5;
        const updatedScale =
            event.deltaY > 0
                ? Math.max(1, scale - scaleVal)
                : Math.min(3, scale + scaleVal);
        setScale(updatedScale);
        console.log('Scale: ', scale);
    };

    useEffect(() => {
        if (!editorRef.current) return;
        editorRef.current.addEventListener('wheel', handleWheel);

        return () => {
            editorRef.current?.removeEventListener('wheel', handleWheel);
        };
    }, [scale]);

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
                                gate: newGate,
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
                    transform: ` scale(${scale}) ${
                        clickOrigin && delta
                            ? `translate(${cumulativePosition.x + delta.x}px, ${cumulativePosition.y + delta.y}px)`
                            : `translate(${cumulativePosition.x}px, ${cumulativePosition.y}px)`
                    }`,
                }}
            >
                <div>
                    {Array.from(gatePositions.entries()).map(
                        ([id, position]) => (
                            <EditorGateInstance
                                key={id}
                                x={position.x}
                                y={position.y}
                                gate={position.gate}
                            />
                        ),
                    )}
                    <Wire editorRef={editorRef} scale={scale} x1={0} y1={0} />
                </div>
            </div>
        </div>
    );
}
