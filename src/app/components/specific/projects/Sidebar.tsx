import React, { useState, useContext } from "react";
import { Context } from "@/app/projects/[project]/page";
import Item from "@/app/components/specific/projects/Item";

export default function Sidebar() {
    const mouseHeld = useContext(Context);
    return (
        <div className="bg-slate-500 w-fit h-full p-5">
            <Item title={"AND Gate"} />
        </div>
    );
}
