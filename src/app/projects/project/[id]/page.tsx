'use client';

import React, { useState, createContext, useRef, useEffect } from 'react';
import Sidebar from '@/app/components/specific/projects/Sidebar';
import EditorSurface from '@/app/components/specific/projects/EditorSurface';
import DraggableGate from '@/app/components/specific/projects/DraggableGate';
import { useMousePos } from '@/app/hooks/useMousePos';
import { Graph } from '@/lib/Graph';
import { useParams } from 'next/navigation';
import { getProject } from '@/lib/utils/getProject';
import Project from '@/lib/Project';

type ProjectContextType = {
    isMouseClicked: boolean;
    setIsMouseClicked: React.Dispatch<React.SetStateAction<boolean>>;
    mouseX: number;
    mouseY: number;
    setMouseX: React.Dispatch<React.SetStateAction<number>>;
    setMouseY: React.Dispatch<React.SetStateAction<number>>;
    clickedItem: string | null;
    setClickedItem: React.Dispatch<React.SetStateAction<string | null>>;
    workingProject: Project | null;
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
});

export default function page() {
    const params = useParams();
    const projectIdURL = params.id as string;

    const [isMouseClicked, setIsMouseClicked] = useState(false);
    const [mouseY, setMouseY] = useState(0);
    const [mouseX, setMouseX] = useState(0);
    const [clickedItem, setClickedItem] = useState<string | null>(null);
    const pageRef = useRef<HTMLDivElement>(null);

    const [isValidProject, setValidProject] = useState(false);
    const [loading, setLoading] = useState(true);
    const [workingProject, setWorkingProject] = useState<Project | null>(null);

    useMousePos(pageRef, setMouseX, setMouseY, isMouseClicked);

    useEffect(() => {
        if (!isMouseClicked) {
            setClickedItem(null);
        }
    }, [isMouseClicked]);

    useEffect(() => {
        const projectData = getProject(projectIdURL); //Proj data is OBJ. should change this soon
        if (projectData) {
            try {
                const projObjId = projectData.id;
                if (projObjId.toString() == projectIdURL) {
                    console.log('Got project: ', projObjId.toString());
                    setValidProject(true);
                    setWorkingProject(projectData);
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
        return (
            <div className='flex h-svh w-svw items-center justify-center'>
                <div className='text-center'>
                    <h2 className='mb-4 text-xl font-bold'>
                        Project Not Found
                    </h2>
                    <p>No project exists with ID: {projectIdURL}</p>
                    <p>Please create a new project.</p>
                </div>
            </div>
        );
    }

    return (
        <div className='flex h-svh w-svw' ref={pageRef}>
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
                }}
            >
                <Sidebar />
                <EditorSurface />
                <DraggableGate />
            </ProjectContext.Provider>
        </div>
    );
}
