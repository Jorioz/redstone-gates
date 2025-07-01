import React, { useState, useContext } from "react";
import Item from "@/app/components/specific/projects/Item";
import { MouseContext } from "@/app/projects/[project]/page";

export default function Sidebar() {
    const mouseContext = useContext(MouseContext);
    const { setIsMouseClicked } = mouseContext;
    return (
        <div
            className="bg-slate-500 w-fit h-full p-5"
            onMouseDown={() => setIsMouseClicked(true)}
            onMouseUp={() => setIsMouseClicked(false)}
        >
            <Item title={"AND Gate"} />
        </div>
    );
}
