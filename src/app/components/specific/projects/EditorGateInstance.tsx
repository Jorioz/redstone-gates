import React from 'react';
import { GateType } from '@/lib/Gates';
import { LogicGate } from '@/lib/LogicGate';
import {
    GiLogicGateAnd,
    GiLogicGateOr,
    GiLogicGateNot,
    GiLogicGateNand,
    GiLogicGateNor,
    GiLogicGateXor,
    GiLogicGateNxor,
} from 'react-icons/gi';
import GateInputPin from './GateInputPin';
import GateOutputPin from './GateOutputPin';

interface EditorGateInstanceProps {
    x: number;
    y: number;
    gate: LogicGate;
}

export default function EditorGateInstance({
    x = 0,
    y = 0,
    gate,
}: EditorGateInstanceProps) {
    const ICON_SIZE = 48;
    const renderIcon = () => {
        switch (gate.getType()) {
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

    if (gate.getType() === GateType.NOT) {
        return (
            <div
                className='absolute z-10 h-fit w-fit items-center justify-center'
                style={{
                    left: `${x}px`,
                    top: `${y}px`,
                    transform: 'translate(-50%, -50%)',
                }}
            >
                {renderIcon() || 'unk.'}
                <GateInputPin className='top-1/2' />
                <GateOutputPin className='top-1/2 left-full' />
            </div>
        );
    } else {
        return (
            <div
                className='absolute z-10 h-fit w-fit items-center justify-center'
                style={{
                    left: `${x}px`,
                    top: `${y}px`,
                    transform: 'translate(-50%, -50%)',
                }}
            >
                {renderIcon() || 'unk.'}
                <GateInputPin className='top-1/3' />
                <GateInputPin className='top-2/3' />
                <GateOutputPin className='top-1/2 left-full' />
            </div>
        );
    }
}
