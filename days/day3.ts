import {readFileSync} from "../main";

function isSquare(x: number, y: number, size: number, rotation: number, lines: string[]) {
    size = size-1;

    if(lines.length <= y) return false;
    if(lines[y].length <= x) return false;
    if(lines.length <= y+size) return false;
    if(lines[y+size].length <= x+size) return false;

    return (lines[y].charAt(x+rotation) === "#") &&
        (lines[y+rotation].charAt(x+size) === "#") &&
        (lines[y+size-rotation].charAt(x) === "#") &&
        (lines[y+size].charAt(x+size-rotation) === "#");
}

export default function solve() {
    const inp = readFileSync('inputs/3.txt');

    let i = 0;
    const lines  = inp.split('\n').filter(line => line.trim().length > 0);
    for(let y = 0; y < lines.length; y++) {
        for(let x = 0; x < lines[y].length; x++) {
            for(let s = 2; s <= lines[y].length; s++) {
                for(let r = 0; r < s-1; r++) {
                    const res = isSquare(x, y, s, r, lines);
                    if(res) {
                        console.log(x,y,s);
                        i++;
                    }
                }
            }
        }
    }
    console.log(i);
}