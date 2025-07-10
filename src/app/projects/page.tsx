'use client';
import React, { useState } from 'react';
import { Graph } from '@/lib/Graph';
import { useRouter } from 'next/navigation';
import { GoPlus, GoUpload } from 'react-icons/go';
import Project from '../components/Project';
import Link from 'next/link';

const tempStorage = new Map<string, Graph>();

export default function page() {
    const router = useRouter();
    const [hasProject, setHasProject] = useState(false);

    const createNewProject = () => {
        const projectId = Date.now().toString();
        const newGraph = new Graph();
        tempStorage.set(projectId, newGraph);
        router.push(`/projects/${projectId}`);
    };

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
                    <div className='grid w-full grid-cols-1 gap-4 sm:grid-cols-2'></div>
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

export { tempStorage };
