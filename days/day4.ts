import {readFileSync} from "../main";

function printBarcode(input: string): number {
    for (let len = 1; len <= input.length; len++) {
        const pattern = Array(len).fill("?");

        let valid = true;

        for (let i = 0; i < input.length; i++) {
            const color = input[i];

            if (color === "?") continue;

            const index = i % len;

            if (pattern[index] === "?") {
                pattern[index] = color;
            } else if (pattern[index] !== color) {
                valid = false;
                break;
            }
        }

        if (valid) return len;
    }

    return input.length;
}

export default function solve() {
    const inp = readFileSync("inputs/4.txt");

    let cost = 0;
    inp.split(/\r?\n/).filter(Boolean).forEach(line => {
        cost += printBarcode(line);
    });
    console.log(cost);
}