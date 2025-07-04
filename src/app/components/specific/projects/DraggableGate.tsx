import React, { useState, useContext } from "react";
import { MouseContext } from "@/app/projects/[project]/page";

export default function DraggableGate() {
    const mouseContext = useContext(MouseContext);
    const { isMouseClicked, mouseX, mouseY, clickedItem } = mouseContext;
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
