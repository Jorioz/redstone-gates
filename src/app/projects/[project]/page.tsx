"use client";

import React, { useState, createContext, useRef, useEffect } from "react";
import Sidebar from "@/app/components/specific/projects/Sidebar";
import EditorSurface from "@/app/components/specific/projects/EditorSurface";
import DraggableGate from "@/app/components/specific/projects/DraggableGate";
import { useMousePos } from "@/app/hooks/useMousePos";
import { Graph } from "@/lib/Graph";
import { useParams } from "next/navigation";
import { tempStorage } from "../page";

type ProjectContextType = {
    isMouseClicked: boolean;
    setIsMouseClicked: React.Dispatch<React.SetStateAction<boolean>>;
    mouseX: number;
    mouseY: number;
    setMouseX: React.Dispatch<React.SetStateAction<number>>;
    setMouseY: React.Dispatch<React.SetStateAction<number>>;
    clickedItem: string | null;
    setClickedItem: React.Dispatch<React.SetStateAction<string | null>>;
    graph: Graph | null;
    setGraph: React.Dispatch<React.SetStateAction<Graph | null>>;
};

export const ProjectContext = createContext<ProjectContextType>({
    isMouseClicked: false,
    setIsMouseClicked: () => {},
    mouseX: 0,
    mouseY: 0,
    setMouseX: () => {},
    setMouseY: () => {},
    clickedItem: null,
    setClickedItem: () => {},
    graph: null,
    setGraph: () => {},
});

export default function page() {
    const params = useParams();
    const projectId = params.project as string;

    const [isMouseClicked, setIsMouseClicked] = useState(false);
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const [clickedItem, setClickedItem] = useState<string | null>(null);
    const pageRef = useRef<HTMLDivElement>(null);

    const [isValidProject, setValidProject] = useState(false);
    const [loading, setLoading] = useState(true);
    const [graph, setGraph] = useState<Graph | null>(null);

    useMousePos(pageRef, setMouseX, setMouseY, isMouseClicked);

    useEffect(() => {
        if (!isMouseClicked) {
            setClickedItem(null);
        }
    }, [isMouseClicked]);

    useEffect(() => {
        const existingGraph = tempStorage.get(projectId);
        if (existingGraph) {
            setGraph(existingGraph);
            setValidProject(true);
            console.log(`Now working in Project ID: ${projectId}`);
        } else {
            console.log(`No project found with ID: ${projectId}`);
        }
        setLoading(false);
    }, [projectId]);

    if (loading) {
        return (
            <div className="w-svw h-svh flex items-center justify-center">
                <div>Loading project...</div>
            </div>
        );
    }

    if (!isValidProject) {
        return (
            <div className="w-svw h-svh flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-xl font-bold mb-4">
                        Project Not Found
                    </h2>
                    <p>No project exists with ID: {projectId}</p>
                    <p>Please create a new project.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-svw h-svh flex" ref={pageRef}>
            <ProjectContext.Provider
                value={{
                    isMouseClicked,
                    setIsMouseClicked,
                    mouseX,
                    mouseY,
                    setMouseX,
                    setMouseY,
                    clickedItem,
                    setClickedItem,
                    graph,
                    setGraph,
                }}
            >
                <Sidebar />
                <EditorSurface />
                <DraggableGate />
            </ProjectContext.Provider>
        </div>
    );
}
