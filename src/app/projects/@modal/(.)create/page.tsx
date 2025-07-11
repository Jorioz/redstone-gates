'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import Modal from '@/app/components/Modal';
import CreateProject from '@/app/components/CreateProjectMenu';

export default function CreateModal() {
    const router = useRouter();
    const handleClose = () => {
        router.back();
    };

    return (
        <Modal onClose={handleClose}>
            <CreateProject onClose={handleClose} />
        </Modal>
    );
}
