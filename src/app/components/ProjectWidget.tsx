import React from 'react';
import { GoDownload, GoGear, GoTrash } from 'react-icons/go';
import Link from 'next/link';
interface ProjectProps {
    id: string;
    name?: string;
    description?: string;
    created?: string;
    modified?: string;
}

export default function ProjectWidget({
    id,
    name = 'projectTitle',
    description = '',
    created = 'unknown',
    modified = 'never',
}: ProjectProps) {
    return (
        <div className='col-span-1 flex w-full flex-col gap-3 rounded-lg bg-zinc-800 p-3 font-mono'>
            <div className='flex w-full justify-center'>
                <h1 className='text-xl tracking-tighter'>{name}</h1>
            </div>
            <div className='min-h-5'>
                <h2>{description}</h2>
            </div>
            <div className='grid grid-cols-2 text-sm font-extralight opacity-50'>
                <p>Created</p>
                <p>{created}</p>
                <p>Modified</p>
                <p>{modified}</p>
            </div>
            <div className='flex w-full flex-row justify-between gap-3'>
                <button className='cursor-pointer rounded-md bg-zinc-700 p-2 duration-150 hover:bg-zinc-600'>
                    <GoDownload size={24} />
                </button>
                <button className='cursor-pointer rounded-md bg-zinc-700 p-2 duration-150 hover:bg-zinc-600'>
                    <GoGear size={24} />
                </button>
                <button className='cursor-pointer rounded-md bg-zinc-700 p-2 duration-150 hover:bg-red-400'>
                    <GoTrash size={24} />
                </button>
                <Link
                    className='text-background ml-auto cursor-pointer rounded-lg bg-orange-100 p-2 px-4 duration-150 hover:bg-orange-200'
                    scroll={false}
                    href={`/projects/project/${id}`}
                >
                    Open
                </Link>
            </div>
        </div>
    );
}
