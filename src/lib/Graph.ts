import { LoggingConfig } from "next/dist/server/config-shared";
import { LogicGate } from "./utils/LogicGate";

export class Graph {
    id: string;
    gates: Map<number, LogicGate>; // GateID, LogicGate
    connections: Map<number, number[]>; // GateId, ConnectedGates[GateID,...]

    constructor(id?: string) {
        this.id = id || Date.now().toString();
        this.gates = new Map();
        this.connections = new Map();
        console.log(`Graph Created ID: ${this.id}`);
    }

    addGate(gate: LogicGate): void {
        this.gates.set(gate.id, gate);
        if (!this.connections.has(gate.id)) {
            this.connections.set(gate.id, []);
        }
    }

    connectGates(fromId: number, toId: number): void {
        if (!this.gates.has(fromId)) {
            throw new Error("fromID does not exist.");
        } else if (!this.gates.has(toId)) {
            throw new Error("toID does not exist.");
        }
        const connections = this.connections.get(fromId) || [];
        if (!connections.includes(toId)) {
            connections.push(toId);
            this.connections.set(fromId, connections);
        }
    }

    getConnectedGates(gateId: number): LogicGate[] {
        const connectedIds = this.connections.get(gateId) || [];
        return connectedIds.map((id) => this.gates.get(id)!).filter(Boolean);
    }

    get numGates(): number {
        return this.gates.size;
    }
}
