import { Dialog } from '@headlessui/react';
import { useRef, ReactNode, RefObject } from 'react';

interface ModalProps {
    onClose?: () => void;
    children: ReactNode;
}

export default function Modal({ onClose = () => {}, children }: ModalProps) {
    const overlayRef = useRef<HTMLDivElement>(null);

    return (
        <Dialog
            static
            open={true}
            onClose={onClose}
            initialFocus={overlayRef as RefObject<HTMLElement | null>}
            className='fixed inset-0 z-10 flex items-center justify-center p-3'
        >
            <div
                ref={overlayRef}
                className='fixed inset-0 bg-black opacity-50'
            />
            <div className='relative flex w-full items-center justify-center sm:w-xl'>
                {children}
            </div>
        </Dialog>
    );
}
