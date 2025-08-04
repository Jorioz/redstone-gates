import React, { useState, useContext } from 'react';
import { ProjectContext } from '@/app/projects/project/[id]/page';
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

export default function GateDragPreview() {
    const projectContext = useContext(ProjectContext);
    const { isMouseClicked, mouseX, mouseY, clickedItem, scale } =
        projectContext;
    const ICON_SIZE = 48 * scale;

    const renderIcon = () => {
        switch (clickedItem) {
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
            className={`absolute h-fit w-fit opacity-50 ${isMouseClicked ? 'visible' : 'hidden'}`}
            style={{
                transform: `translate(${mouseX - ICON_SIZE / 2}px, ${mouseY - ICON_SIZE / 2}px)`,
            }}
        >
            {renderIcon() || 'unknownDragPreview'}
        </div>
    );
}
