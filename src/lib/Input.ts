interface InputInterface {
    value: boolean;
}

export class Input implements InputInterface {
    value: boolean;

    constructor(value: boolean) {
        this.value = value;
    }
}
