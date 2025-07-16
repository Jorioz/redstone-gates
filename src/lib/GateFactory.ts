import * as Gates from './Gates';
import { Graph } from './Graph';

function generateId(graph: Graph): number {
    let id: number;
    do {
        id = Math.floor(Math.random() * 10000);
    } while (graph.gates.has(id));
    return id;
}

export function createGate(type: Gates.GateType, graph: Graph) {
    const id = generateId(graph);
    switch (type) {
        case Gates.GateType.AND:
            return new Gates.AndGate(id);
        case Gates.GateType.OR:
            return new Gates.OrGate(id);
        case Gates.GateType.NOT:
            return new Gates.NotGate(id);
        case Gates.GateType.NAND:
            return new Gates.NandGate(id);
        case Gates.GateType.NOR:
            return new Gates.NorGate(id);
        case Gates.GateType.XOR:
            return new Gates.XorGate(id);
        case Gates.GateType.XNOR:
            return new Gates.XnorGate(id);
        default:
            throw new Error(`UNK. Gate: '${type}'`);
    }
}
