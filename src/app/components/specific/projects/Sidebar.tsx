import React, { useState, useContext } from "react";
import Item from "@/app/components/specific/projects/Item";

export default function Sidebar() {
    const items = [
        "AND Gate",
        "OR Gate",
        "NOT Gate",
        "NAND Gate",
        "NOR Gate",
        "XOR Gate",
        "XNOR Gate",
    ];

    return (
        <div className="bg-slate-500 w-fit h-full p-5 ">
            {items.map((title, index) => (
                <Item key={index} title={title} />
            ))}
        </div>
    );
}
