import { LogicGate } from "@/lib/utils/LogicGate";
import { Input } from "@/lib/utils/Input";

export enum Gate {
    AND = "AND",
    OR = "OR",
    NOT = "NOT",
    NAND = "NAND",
    NOR = "NOR",
    XOR = "XOR",
    XNOR = "XNOR",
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
}
