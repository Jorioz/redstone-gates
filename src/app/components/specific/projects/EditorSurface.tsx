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

    const [mouseStartTime, setMouseStartTime] = useState<Date | null>(null);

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

        if (mouseStartTime) {
            const release = new Date();
            const time = release.getTime() - mouseStartTime.getTime();
            console.log(`Held mouse for ${time} ms`);
        }

        setClickOrigin(null);
        setDelta(null);
        setCursorType('cursor-default');
        setMouseStartTime(null);
    };

    const handleMouseMove = (event: React.MouseEvent) => {
        // calc displacement
        if (isFocused && clickOrigin) {
            const deltaX = event.clientX - clickOrigin.x;
            const deltaY = event.clientY - clickOrigin.y;
            setDelta({ x: deltaX, y: deltaY });
            checkCollision();
        }
        // Set time for initial mouse move
        if (delta && !mouseStartTime) {
            setMouseStartTime(new Date());
        }
    };

    const checkCollision = () => {
        if (!editorRef.current || !mouseStartTime || !delta) return;
        const PADDING = 100;
        const editorSurface = editorRef.current.getBoundingClientRect();
        const topBound = PADDING;
        const bottomBound = window.innerHeight - PADDING;
        const leftBound = PADDING;
        const rightBound = window.innerWidth - PADDING;

        const now = new Date();
        const collideTime = now.getTime() - mouseStartTime.getTime();
        if (collideTime === 0) return;

        if (editorSurface.top >= topBound) {
            const yVelocity = delta.y / collideTime;
            console.log('Top collision velocity:', yVelocity);
        }
        if (editorSurface.bottom <= bottomBound) {
            const yVelocity = delta.y / collideTime;
            console.log('Bottom collision velocity:', yVelocity);
        }
        if (editorSurface.left >= leftBound) {
            const xVelocity = delta.x / collideTime;
            console.log('Left collision velocity: ', xVelocity);
        }
        if (editorSurface.right <= rightBound) {
            const xVelocity = delta.x / collideTime;
            console.log('Right collision velocity: ', xVelocity);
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
