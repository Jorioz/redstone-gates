import React, { useState, useContext } from "react";
import { ProjectContext } from "@/app/projects/[project]/page";

export default function DraggableGate() {
    const projectContext = useContext(ProjectContext);
    const { isMouseClicked, mouseX, mouseY, clickedItem } = projectContext;
    return (
        <div
            className={`bg-amber-300 h-fit w-fit absolute 
            ${isMouseClicked ? "visible" : "hidden"}`}
            style={{
                transform: `translate(${mouseX}px, ${mouseY}px)`,
            }}
        >
            {clickedItem || "DraggableGate"}
        </div>
    );
}
