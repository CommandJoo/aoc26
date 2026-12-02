import {readFileSync} from "../main";

function calcWay(position: string, goal: string): { position: string, way: number } {
    const order = "roygbv";

    const posIdx = order.indexOf(position);
    const goalIdx = order.indexOf(goal);

    let way = 0;

    if(posIdx === goalIdx) {
        way = 6;
    }else if(posIdx < goalIdx) {
        way = goalIdx-posIdx;
    } else if(posIdx > goalIdx) {
        const partA = order.length - posIdx;
        const partB = goalIdx;
        way = partA+partB;
    }

    return {position: goal, way};
}

function longestDistance(position: string, program: string) {
    const order = "roygbv";
    for(let i = 6; i > 0; i--) {
        const searchChar = order.charAt((order.indexOf(position) + i) % order.length);
        if(program.indexOf(searchChar) > -1) {
            return searchChar;
        }
    }
}

function sortProgram(program: string) {
    let newProgram = "";
    let position = "r";

    while(program.length > 0) {
        const longest = longestDistance(position, program);
        if(!longest) {
            break;
        }

        const idx = program.indexOf(longest);
        if(idx > -1) {
            let arr = program.split("");
            arr.splice(idx, 1);
            program = arr.join("");
        }


        position = longest;
        newProgram += longest;
    }

    return newProgram;
}

export default function solve() {
    const out = readFileSync('inputs/2.txt');
    const nums = out.split("");
    const nums2 = sortProgram(out).split("");

    let pos = "r";
    let dist = 0;
    while(nums.length > 0) {
        const current = nums.shift();
        if(!current) {
            console.log("Not found, length: "+nums.length);
            break;
        }
        if(current === "\n") {
            continue;
        }
        const res = calcWay(pos, current);
        dist += res.way;
        pos = res.position;
    }

    let pos2 = "r";
    let dist2 = 0;
    while(nums2.length > 0) {
        const current = nums2.shift();
        if(!current) {
            console.log("Not found, length: "+nums2.length);
            break;
        }
        if(current === "\n") {
            continue;
        }
        const res = calcWay(pos2, current);
        dist2 += res.way;
        pos2 = res.position;
    }

    console.log("Distance: ", dist)
    console.log("Distance: ", dist2)
}