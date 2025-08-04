'use client';

import React, { useState, createContext, useRef, useEffect } from 'react';
import Sidebar from '@/app/components/specific/projects/Sidebar';
import EditorSurface from '@/app/components/specific/projects/EditorSurface';
import GateDragPreview from '@/app/components/specific/projects/GateDragPreview';
import ProjectNotFound from '@/app/components/specific/projects/ProjectNotFound';

import { useMousePos } from '@/app/hooks/useMousePos';
import { Graph } from '@/lib/Graph';
import { useParams } from 'next/navigation';
import { getProject } from '@/lib/utils/getProject';
import Project from '@/lib/Project';
import { GateType } from '@/lib/Gates';

type ProjectContextType = {
    isMouseClicked: boolean;
    setIsMouseClicked: React.Dispatch<React.SetStateAction<boolean>>;
    mouseX: number;
    mouseY: number;
    setMouseX: React.Dispatch<React.SetStateAction<number>>;
    setMouseY: React.Dispatch<React.SetStateAction<number>>;
    clickedItem: GateType | null;
    setClickedItem: React.Dispatch<React.SetStateAction<GateType | null>>;
    workingProject: Project | null;
    scale: number;
    setScale: React.Dispatch<React.SetStateAction<number>>;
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
    workingProject: null,
    scale: 1,
    setScale: () => {},
});

export default function Editor() {
    const params = useParams();
    const projectIdURL = params.id as string;

    const [isMouseClicked, setIsMouseClicked] = useState(false);
    const [mouseY, setMouseY] = useState(0);
    const [mouseX, setMouseX] = useState(0);
    const [clickedItem, setClickedItem] = useState<GateType | null>(null);
    const pageRef = useRef<HTMLDivElement>(null);

    const [isValidProject, setValidProject] = useState(false);
    const [loading, setLoading] = useState(true);
    const [workingProject, setWorkingProject] = useState<Project | null>(null);
    const [scale, setScale] = useState(1);

    useMousePos(pageRef, setMouseX, setMouseY, isMouseClicked);

    useEffect(() => {
        if (!isMouseClicked) {
            setClickedItem(null);
        }
    }, [isMouseClicked]);

    useEffect(() => {
        const projectObj = getProject(projectIdURL);
        if (projectObj) {
            try {
                const projObjId = projectObj.id;
                if (projObjId.toString() == projectIdURL) {
                    console.log('Got project: ', projObjId.toString());

                    // Graph reassmble
                    const graphReconstruct = new Graph(
                        projectObj.projectGraph.id,
                    );
                    graphReconstruct.gates = new Map(
                        Object.entries(projectObj.projectGraph.gates).map(
                            ([key, value]) => [Number(key), value],
                        ),
                    );
                    graphReconstruct.connections = new Map(
                        Object.entries(projectObj.projectGraph.connections).map(
                            ([key, value]) => [Number(key), value],
                        ),
                    );

                    setWorkingProject({
                        ...projectObj,
                        projectGraph: graphReconstruct,
                    });
                    setValidProject(true);
                }
            } catch (error) {
                console.error('Error prasing proj data:', error);
                setValidProject(false);
            }
        } else {
            console.log('Could not find project id');
            setValidProject(false);
        }
        setLoading(false);
    }, [projectIdURL]);

    if (loading) {
        return (
            <div className='flex h-svh w-svw items-center justify-center'>
                <div>Loading project...</div>
            </div>
        );
    }

    if (!isValidProject) {
        return <ProjectNotFound projectId={projectIdURL} />;
    }

    return (
        <div className='flex h-svh w-svw overflow-hidden' ref={pageRef}>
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
                    workingProject,
                    scale,
                    setScale,
                }}
            >
                <Sidebar />
                <EditorSurface />
                <GateDragPreview />
            </ProjectContext.Provider>
        </div>
    );
}
