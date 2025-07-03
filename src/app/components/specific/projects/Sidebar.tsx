import React, { useState, useContext } from "react";
import Item from "@/app/components/specific/projects/Item";

export default function Sidebar() {
    return (
        <div className="bg-slate-500 w-fit h-full p-5">
            <Item title={"AND Gate"} />
        </div>
    );
}
