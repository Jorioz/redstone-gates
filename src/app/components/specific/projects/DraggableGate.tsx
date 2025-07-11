import React, { useState, useContext } from 'react';
import { ProjectContext } from '@/app/projects/project/[id]/page';

export default function DraggableGate() {
    const projectContext = useContext(ProjectContext);
    const { isMouseClicked, mouseX, mouseY, clickedItem } = projectContext;
    return (
        <div
            className={`absolute h-fit w-fit bg-amber-300 ${isMouseClicked ? 'visible' : 'hidden'}`}
            style={{
                transform: `translate(${mouseX}px, ${mouseY}px)`,
            }}
        >
            {clickedItem || 'DraggableGate'}
        </div>
    );
}
