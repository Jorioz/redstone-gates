import * as Gates from "./utils/Gates";

export function createGate(type: Gates.Gate) {
    switch (type) {
        case Gates.Gate.AND:
            return new Gates.AndGate(id);
    }
}
