import React, { useRef, useEffect, useContext } from 'react';
import { ProjectContext } from '@/app/projects//project/[id]/page';
import { useMouseUpOutside } from '@/app/hooks/useMouseUpOutside';
import { GateType } from '@/lib/Gates';
import {
    GiLogicGateAnd,
    GiLogicGateOr,
    GiLogicGateNot,
    GiLogicGateNand,
    GiLogicGateNor,
    GiLogicGateXor,
    GiLogicGateNxor,
} from 'react-icons/gi';

interface SidebarGateOptionProps {
    title: GateType;
}
const ICON_SIZE = 48;

export default function SidebarGateOption({ title }: SidebarGateOptionProps) {
    const itemRef = useRef<HTMLDivElement>(null);
    const projectContext = useContext(ProjectContext);
    const { isMouseClicked, setIsMouseClicked, setClickedItem } =
        projectContext;

    useMouseUpOutside(itemRef, setIsMouseClicked, isMouseClicked);

    const renderIcon = () => {
        switch (title) {
            case GateType.AND:
                return <GiLogicGateAnd size={ICON_SIZE} />;
            case GateType.OR:
                return <GiLogicGateOr size={ICON_SIZE} />;
            case GateType.NOT:
                return <GiLogicGateNot size={ICON_SIZE} />;
            case GateType.NAND:
                return <GiLogicGateNand size={ICON_SIZE} />;
            case GateType.NOR:
                return <GiLogicGateNor size={ICON_SIZE} />;
            case GateType.XOR:
                return <GiLogicGateXor size={ICON_SIZE} />;
            case GateType.XNOR:
                return <GiLogicGateNxor size={ICON_SIZE} />;
            default:
                return null;
        }
    };

    return (
        <div
            className='group flex aspect-square h-fit w-auto cursor-grab flex-col items-center justify-center rounded-md bg-zinc-700 p-5 duration-150 select-none hover:bg-zinc-600'
            ref={itemRef}
            onMouseDown={() => {
                setIsMouseClicked(true);
                setClickedItem(title);
            }}
            onMouseUp={() => {
                setIsMouseClicked(false);
                setClickedItem(null);
            }}
        >
            <div className='duration-150 group-hover:text-orange-300'>
                {renderIcon()}
            </div>
            <div className='font-mono tracking-wide duration-150 group-hover:text-orange-300'>
                {title}
            </div>
        </div>
    );
}
