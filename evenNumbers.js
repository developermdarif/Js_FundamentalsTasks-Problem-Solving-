const numbers = [12, 98, 5, 41, 23, 78, 46];
let evenArray = [];
for(const number of numbers){
    // console.log(number);
    if(number%2 ===0){
        // console.log(number);
        let output = evenArray.push(number);
    }    
}
console.log(evenArray);