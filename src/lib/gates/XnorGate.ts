class XnorGate {
    inputA: Input;
    inputB: Input;

    constructor(inputA: Input, inputB: Input) {
        this.inputA = inputA;
        this.inputB = inputB;
    }

    output() {
        return new Input(!(this.inputA.value !== this.inputB.value));
    }
}
