import { LogicGate } from '@/lib/LogicGate';
import { Input } from '@/lib/Input';

export enum GateType {
    AND = 'AND',
    OR = 'OR',
    NOT = 'NOT',
    NAND = 'NAND',
    NOR = 'NOR',
    XOR = 'XOR',
    XNOR = 'XNOR',
}

export class AndGate extends LogicGate {
    constructor(id: number) {
        super(id);
    }
    compute(): void {
        if (!this.inputA) {
            throw new Error(`{${this.id} : AND} missing inputA`);
        }
        if (!this.inputB) {
            throw new Error(`{${this.id} : AND} missing inputB`);
        }
        this.output = new Input(this.inputA.value && this.inputB.value);
    }

    getType(): GateType {
        return GateType.AND;
    }
}

export class OrGate extends LogicGate {
    constructor(id: number) {
        super(id);
    }
    compute(): void {
        if (!this.inputA) {
            throw new Error(`{${this.id} : OR} missing inputA`);
        }
        if (!this.inputB) {
            throw new Error(`{${this.id} : OR} missing inputB`);
        }
        this.output = new Input(this.inputA.value || this.inputB.value);
    }
    getType(): GateType {
        return GateType.OR;
    }
}

export class NotGate extends LogicGate {
    constructor(id: number) {
        super(id);
    }
    compute(): void {
        if (!this.inputA) {
            throw new Error(`{${this.id} : NOT} missing inputA`);
        }
        if (this.inputB != null) {
            throw new Error(`{${this.id} : NOT} only takes single input A`);
        }
        this.output = new Input(!this.inputA.value);
    }
    getType(): GateType {
        return GateType.NOT;
    }
}

export class NandGate extends LogicGate {
    constructor(id: number) {
        super(id);
    }
    compute(): void {
        if (!this.inputA) {
            throw new Error(`{${this.id} : nAND} missing inputA`);
        }
        if (!this.inputB) {
            throw new Error(`{${this.id} : nAND} missing inputB`);
        }
        this.output = new Input(!(this.inputA.value && this.inputB.value));
    }
    getType(): GateType {
        return GateType.NAND;
    }
}

export class NorGate extends LogicGate {
    constructor(id: number) {
        super(id);
    }
    compute(): void {
        if (!this.inputA) {
            throw new Error(`{${this.id} : nOR} missing inputA`);
        }
        if (!this.inputB) {
            throw new Error(`{${this.id} : nOR} missing inputB`);
        }
        this.output = new Input(!(this.inputA.value || this.inputB.value));
    }
    getType(): GateType {
        return GateType.NOR;
    }
}

export class XorGate extends LogicGate {
    constructor(id: number) {
        super(id);
    }
    compute(): void {
        if (!this.inputA) {
            throw new Error(`{${this.id} : xOR} missing inputA`);
        }
        if (!this.inputB) {
            throw new Error(`{${this.id} : xOR} missing inputB`);
        }
        this.output = new Input(this.inputA.value !== this.inputB.value);
    }
    getType(): GateType {
        return GateType.XOR;
    }
}

export class XnorGate extends LogicGate {
    constructor(id: number) {
        super(id);
    }
    compute(): void {
        if (!this.inputA) {
            throw new Error(`{${this.id} : xnOR} missing inputA`);
        }
        if (!this.inputB) {
            throw new Error(`{${this.id} : xnOR} missing inputB`);
        }
        this.output = new Input(!(this.inputA.value !== this.inputB.value));
    }
    getType(): GateType {
        return GateType.XNOR;
    }
}
