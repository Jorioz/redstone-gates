import { Input } from "@/lib/utils/Input";

interface GateInterface {
    id: number;
    inputA: Input | null;
    inputB: Input | null;
    output: Input | null;
    compute(): void;
}

export abstract class LogicGate implements GateInterface {
    id: number;
    private _inputA: Input | null = null;
    private _inputB: Input | null = null;
    private _output: Input | null = null;

    constructor(id: number, inputA: Input, inputB?: Input) {
        this.id = id;
        this._inputA = inputA || null;
        this._inputB = inputB || null;
    }

    get inputA() {
        return this._inputA;
    }

    set inputA(input: Input | null) {
        this._inputA = input;
        this._output = null;
    }

    get inputB() {
        return this._inputB;
    }

    set inputB(input: Input | null) {
        this._inputB = input;
        this._output = null;
    }

    get output() {
        return this._output;
    }

    protected set output(output: Input | null) {
        this._output = output;
    }

    abstract compute(): void;
}
