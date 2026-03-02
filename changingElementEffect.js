const orginal =[1, 2, 3];

const copy = orginal;
// copy[0]= 99;
console.log(orginal);
// console.log(copy);
/**
 * This is not working peoperly
*/
const copied =[...orginal];
console.log(copied);
copied[0] =99
console.log(copied);

