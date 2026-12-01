import {readFileSync} from "../main";

type pair = {
    id: number;
    count: number;
}

export default function solve() {
    const nums = readFileSync('inputs/1.txt').split("\n").map(s => Number(s.trim()));
    let occurences: pair[] = [];

    for(let i = 0; i < nums.length; i++) {
        const idx = occurences.findIndex(x => x.id === nums[i]);
        if(idx !== -1) {
            occurences[idx] = {id: nums[i], count: occurences[idx].count+1};
        }else {
            occurences.push({id: nums[i], count: 1});
        }
    }

    occurences.sort((a, b) => {
        return a.count - b.count;
    })

    console.log("Highest 3 product: ", occurences[occurences.length-1].id * occurences[occurences.length - 2].id * occurences[occurences.length - 3].id);
    console.log("Lowest 3 product: ", occurences[0].id * occurences[1].id * occurences[2].id);
}