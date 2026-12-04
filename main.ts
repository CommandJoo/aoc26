import * as fs from "node:fs";
import solve from "./days/day4";

export function readFileSync(path: string) {
    return fs.readFileSync(path, 'utf8');
}

function main() {
    solve();
}

main();