class NotGate {
    inputA: Input;
    inputB: null;

    constructor(inputA: Input, inputB: null) {
        this.inputA = inputA;
        this.inputB = inputB;
    }

    output() {
        return new Input(!this.inputA.value);
    }
}
