import * as Gates from "./utils/Gates";
import { Graph } from "./Graph";

function generateId(graph: Graph): number {
    let id: number;
    do {
        id = Math.floor(Math.random() * 10000);
    } while (graph.gates.has(id));
    return id;
}

export function createGate(type: Gates.Gate, graph: Graph) {
    const id = generateId(graph);
    switch (type) {
        case Gates.Gate.AND:
            return new Gates.AndGate(id);
        case Gates.Gate.OR:
            return new Gates.OrGate(id);
        case Gates.Gate.NOT:
            return new Gates.NotGate(id);
        case Gates.Gate.NAND:
            return new Gates.NandGate(id);
        case Gates.Gate.NOR:
            return new Gates.NorGate(id);
        case Gates.Gate.XOR:
            return new Gates.XorGate(id);
        case Gates.Gate.XNOR:
            return new Gates.XnorGate(id);
        default:
            throw new Error(`UNK. Gate: '${type}'`);
    }
}
