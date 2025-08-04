import React, { useState } from 'react';
import SidebarGateOption from '@/app/components/specific/projects/SidebarGateOption';
import { GateType } from '@/lib/Gates';
import { GoTriangleLeft } from 'react-icons/go';

export default function Sidebar() {
    const items = Object.values(GateType);
    const [isMenuVisible, setIsMenuVisible] = useState(true);

    return (
        <div
            className={`absolute z-20 flex h-full flex-col gap-3 bg-zinc-800 p-3 drop-shadow-xl drop-shadow-black transition-transform duration-200 ${
                !isMenuVisible ? '-translate-x-full' : 'translate-x-0'
            }`}
        >
            {items.map((title, index) => (
                <SidebarGateOption key={index} title={title} />
            ))}
            <button
                className='group absolute top-1/2 left-full z-20 -translate-y-1/2 rounded-r-md bg-zinc-800 px-1 py-10 hover:cursor-pointer'
                onClick={() => setIsMenuVisible(!isMenuVisible)}
            >
                <GoTriangleLeft
                    size={32}
                    className={`${!isMenuVisible ? 'rotate-180' : ''} duration-200 group-hover:fill-orange-300`}
                />
            </button>
        </div>
    );
}
