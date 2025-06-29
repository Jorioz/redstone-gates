interface LogicGate {
    inputA: Input;
    inputB: Input | null;
    output(): Input;
}
