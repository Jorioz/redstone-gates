import { Gate } from "@/lib/utils/Gates";
import React from "react";

interface GateItemProps {
    x: number;
    y: number;
}

export default function GateItem({ x = 0, y = 0 }: GateItemProps) {
    return (
        <div
            className=" bg-green-400 h-10 w-10 rounded-full absolute"
            style={{
                left: `${x}px`,
                top: `${y}px`,
                transform: "translate(-50%, -50%)",
            }}
        ></div>
    );
}
