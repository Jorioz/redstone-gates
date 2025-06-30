import React from "react";

interface ItemProps {
    title: string;
}

export default function Item({ title }: ItemProps) {
    return <div className="border-2 cursor-grab">{title}</div>;
}
