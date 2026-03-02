

function howManyTimes(numbers,cheacking){
    let cheackingLength=[];
    for(number of numbers){
        // console.log(number);
        if(number == cheacking){
            // console.log(number)
            cheackingLength.push(number);
        }
    }
    let output = cheackingLength.length
    return output;
}
const n = [5,6,11,12,98,5,7,3,9,5,6, 5];
let c = 6;
console.log(howManyTimes(n,c));
