import React, { useState, useContext } from 'react';
import Item from '@/app/components/specific/projects/Item';
import { GateType } from '@/lib/Gates';

export default function Sidebar() {
    const items = Object.values(GateType);

    return (
        <div className='absolute z-20 flex h-full flex-col gap-3 bg-zinc-800 p-3 drop-shadow-xl drop-shadow-black'>
            {items.map((title, index) => (
                <Item key={index} title={title} />
            ))}
        </div>
    );
}
