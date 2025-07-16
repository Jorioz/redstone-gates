import React, { useState, useContext } from 'react';
import Item from '@/app/components/specific/projects/Item';
import { GateType } from '@/lib/Gates';

export default function Sidebar() {
    const items = Object.values(GateType);

    return (
        <div className='h-full w-fit bg-slate-500 p-5'>
            {items.map((title, index) => (
                <Item key={index} title={title} />
            ))}
        </div>
    );
}
