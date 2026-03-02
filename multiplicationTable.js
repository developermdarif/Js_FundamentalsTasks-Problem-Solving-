for(i=1; i <= 10; i++){
    let multiplication = 9*i;
    console.log(9,"*",i,":",multiplication);
}
// console.log(multiplication);
/**
 * line 5 will be a error 
 * because multiplication didn't defined outside the loop
 * that means inside a loop if a variable decleared that will be not come outside.
 * but a outside variable can be use inside loop
*/
console.log('---------------Below is the upgraded version--------------')

// Upgraded Version
let n = 150;
let s = 15;
for(i=1; i <= s; i++){
    let multiplication = n*i;
    console.log(n,"*",i,":",multiplication);
}