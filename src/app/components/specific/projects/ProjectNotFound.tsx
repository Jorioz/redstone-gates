import React from 'react';
import { Button } from '@headlessui/react';
import { GoArrowLeft } from 'react-icons/go';
import Link from 'next/link';
interface ProjectNotFoundProps {
    projectId: string;
}

export default function ProjectNotFound({ projectId }: ProjectNotFoundProps) {
    return (
        <div className='flex h-svh w-svw items-center justify-center'>
            <div className='flex flex-col rounded-md bg-zinc-800 p-3 text-center font-mono'>
                <h2 className='mb-4 text-2xl font-bold'>
                    Project not found ;-;
                </h2>
                <p>
                    Could not load project with the ID:{' '}
                    <span className='text-amber-400'>{projectId}</span>
                </p>
                <p className='text-xs font-light opacity-50'>
                    Double check the URL or create a new project.
                </p>
                <Link href={'/projects'}>
                    <Button className='text-background mt-5 flex w-full cursor-pointer items-center justify-center gap-3 rounded-md bg-orange-300 p-2 duration-150 hover:bg-orange-200'>
                        <GoArrowLeft />
                        Go to Projects
                    </Button>
                </Link>
            </div>
        </div>
    );
}
