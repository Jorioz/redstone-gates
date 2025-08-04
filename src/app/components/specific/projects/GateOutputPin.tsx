import React from 'react';

interface GateOutputPinProps {
    className?: string;
}

export default function GateOutputPin({ className }: GateOutputPinProps) {
    return (
        <div className={`absolute -translate-1/2 ${className}`}>
            <div className='aspect-square w-3 rounded-full border-[1px] bg-black hover:w-3.5'></div>
        </div>
    );
}
