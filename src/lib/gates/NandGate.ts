import { LogicGate } from "@/lib/utils/LogicGate";
import { Input } from "@/lib/utils/Input";

export class NandGate extends LogicGate {
    constructor(id: number, inputA: Input, inputB: Input) {
        super(id, inputA, inputB);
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
