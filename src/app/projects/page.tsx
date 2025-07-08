'use client';
import React from 'react';
import { Graph } from '@/lib/Graph';
import { useRouter } from 'next/navigation';

const tempStorage = new Map<string, Graph>();

export default function page() {
    const router = useRouter();

    const createNewProject = () => {
        const projectId = Date.now().toString();
        const newGraph = new Graph();
        tempStorage.set(projectId, newGraph);
        router.push(`/projects/${projectId}`);
    };
    return (
        <div className='flex h-svh w-full justify-center'>
            <div className='h-fit w-full p-2 lg:w-2xl'>
                <div className='flex w-full items-center justify-between gap-5'>
                    <h1 className='text-4xl font-bold'>Your Projects</h1>
                    <h2 className='ml-auto'>Import</h2>
                    <h2 className='rounded-md bg-sky-500'>Create</h2>
                </div>
            </div>
        </div>
    );
}

export { tempStorage };
