const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

// ******** possible way 01 *******
let reverse =[];
for(const color of colors){
    // console.log(color);
    reverse.unshift(color);
}
// console.log(reverse);

// *********** possible way 02 ***********
let ulta = colors.reverse();
/**
 * reverse() function reverse the main array directly
 * because of that after that when I try to access this array this is already reversed :(0_0):
 */
// console.log(ulta)

// ********* possible way 03 ***********
let reverse03 = [];
for(i=0; i<colors.length; i++){
    // console.log(i);
    let reverseElement = colors[i];
    console.log(reverseElement);
    reverse03.unshift(reverseElement)
}
console.log(reverse03);