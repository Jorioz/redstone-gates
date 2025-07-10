import React from 'react';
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

interface CreateProjectProps {
    onClose?: () => void;
}

export default function CreateProject({ onClose }: CreateProjectProps) {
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
                    ></Input>
                </Field>
                <Field className='flex flex-col'>
                    <Label className=''>Description</Label>
                    <Textarea
                        className='resize-none rounded-md bg-zinc-800 px-4 py-2'
                        placeholder='(optional)'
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
                    <Button className='text-background flex cursor-pointer items-center justify-center gap-2 rounded-md bg-orange-300 p-2 duration-150 hover:bg-orange-200'>
                        <GoMoveToEnd />
                        <p>Create & Enter</p>
                    </Button>
                </div>
            </Fieldset>
        </div>
    );
}
