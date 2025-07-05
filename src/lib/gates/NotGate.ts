import { LogicGate } from "@/lib/utils/LogicGate";
import { Input } from "@/lib/utils/Input";

export class NotGate extends LogicGate {
    constructor(id: number, inputA: Input, inputB: Input) {
        super(id, inputA, inputB);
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
