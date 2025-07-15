'use client';
import React, { useState, useEffect } from 'react';
import { Graph } from '@/lib/Graph';
import { GoPlus, GoUpload } from 'react-icons/go';
import ProjectWidget from '../components/ProjectWidget';
import Link from 'next/link';
import { getProject } from '@/lib/utils/getProject';
import verifyProject from '@/lib/utils/verifyProject';

export default function page() {
    type ProjectType = { id: string; name: string; description: string };
    const [projects, setProjects] = useState<ProjectType[]>([]);
    const [hasProject, setHasProject] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProjects = () => {
            const foundProjects: ProjectType[] = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key) {
                    const isValidProject = verifyProject({ key });
                    if (!isValidProject) {
                        console.warn(
                            `Invalid Project found: ${key}. Remove from localStorage to dismiss this warning.`,
                        );
                        continue;
                    }
                    const project = getProject(key);
                    if (project) {
                        foundProjects.push({
                            id: project.id.toString(),
                            name: project.name,
                            description: project.description,
                        });
                    }
                }
            }
            setProjects(foundProjects);
            setHasProject(foundProjects.length > 0);
            setLoading(false);
        };
        loadProjects();
    }, []);

    const listProjects = projects.map((project) => (
        <ProjectWidget
            key={project.id}
            id={project.id}
            name={project.name}
            description={project.description}
        />
    ));

    return (
        <div className='flex h-svh w-full justify-center'>
            <main className='h-fit w-full p-2 sm:w-2xl'>
                <div className='flex w-full items-center justify-between gap-5 py-5 font-mono'>
                    <h1 className='text-2xl font-semibold sm:text-4xl'>
                        Your Projects
                    </h1>
                    <button className='group ml-auto flex cursor-pointer items-center gap-2 rounded-md bg-zinc-800 p-2 duration-150 hover:bg-zinc-700 hover:text-white'>
                        <GoUpload className='group-hover:fill-white' />
                        Import
                    </button>
                    <Link
                        className='text-background flex cursor-pointer items-center gap-2 rounded-md bg-orange-300 p-2 duration-150 hover:bg-orange-200'
                        scroll={false}
                        href={`/projects/create`}
                    >
                        <GoPlus />
                        Create
                    </Link>
                </div>
                {hasProject ? (
                    <div className='grid w-full grid-cols-1 gap-4 sm:grid-cols-2'>
                        {listProjects}
                    </div>
                ) : (
                    <div className='flex min-h-56 w-full items-center justify-center'>
                        <h1 className='font-xl font-mono'>
                            No Projects Found. Create or import one!
                        </h1>
                    </div>
                )}
            </main>
        </div>
    );
}
