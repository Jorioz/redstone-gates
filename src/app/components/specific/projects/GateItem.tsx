import { Gate } from '@/lib/Gates';
import React from 'react';

interface GateItemProps {
    x: number;
    y: number;
}

export default function GateItem({ x = 0, y = 0 }: GateItemProps) {
    return (
        <div
            className='absolute h-10 w-10 rounded-full bg-green-400'
            style={{
                left: `${x}px`,
                top: `${y}px`,
                transform: 'translate(-50%, -50%)',
            }}
        ></div>
    );
}
