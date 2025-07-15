import React, { useState } from 'react';
import {
    Field,
    Fieldset,
    Input,
    Label,
    Textarea,
    Legend,
    Button,
} from '@headlessui/react';

import { GoX, GoMoveToEnd } from 'react-icons/go';
import { Graph } from '@/lib/Graph';
import CreateProject from '@/lib/utils/CreateProject';
import { useRouter } from 'next/navigation';

interface CreateProjectProps {
    onClose?: () => void;
}

export default function CreateProjectMenu({ onClose }: CreateProjectProps) {
    const [projectName, setProjectName] = useState('');
    const [description, setDescription] = useState('');
    const [isCreating, setIsCreating] = useState(false);
    const router = useRouter();

    const handleCreateProject = async () => {
        if (!projectName.trim()) {
            alert('Project name required');
            return;
        }
        setIsCreating(true);
        const rawId = Date.now().toString().split('');
        const created = new Date();
        const projectGraph = new Graph();

        try {
            const randomIdArr = [];
            for (let i = 0; i < 6; i++) {
                const randomIndex = Math.floor(Math.random() * rawId.length);
                randomIdArr.push(rawId[randomIndex]);
            }
            const id = Number(randomIdArr.join(''));

            const success = await CreateProject(
                id,
                projectName,
                created,
                projectGraph,
                description,
            );

            if (success) {
                if (onClose) onClose();
                setTimeout(() => {
                    router.push(`/projects/project/${id}`);
                }, 100);
            } else {
                alert('Project ID already exists');
            }
        } catch (error) {
            console.error('Error creating project: ', error);
            alert('Failed to create project');
        } finally {
            setIsCreating(false);
        }
    };

    return (
        <div className='w-full rounded-md bg-zinc-900 p-5 font-mono'>
            <Fieldset className='flex flex-col gap-5'>
                <Legend className='text-xl font-bold'>
                    Create a new project
                </Legend>
                <Field className='flex flex-col'>
                    <Label>Project Name</Label>
                    <Input
                        className='rounded-md bg-zinc-800 px-4 py-2'
                        placeholder='My Project'
                        onChange={(e) => setProjectName(e.target.value)}
                    ></Input>
                </Field>
                <Field className='flex flex-col'>
                    <Label className=''>Description</Label>
                    <Textarea
                        className='resize-none rounded-md bg-zinc-800 px-4 py-2'
                        placeholder='(optional)'
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </Field>
                <div className='flex w-full justify-between'>
                    <Button
                        className='flex cursor-pointer items-center justify-center gap-2 rounded-md bg-red-400 p-2 duration-150 hover:bg-red-300'
                        onClick={onClose}
                    >
                        <GoX />
                        <p>Cancel</p>
                    </Button>
                    <Button
                        className='text-background flex cursor-pointer items-center justify-center gap-2 rounded-md bg-orange-300 p-2 duration-150 hover:bg-orange-200'
                        onClick={handleCreateProject}
                    >
                        <GoMoveToEnd />
                        <p>Create & Enter</p>
                    </Button>
                </div>
            </Fieldset>
        </div>
    );
}
