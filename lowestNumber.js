/**
 * new function [ Math.min() , Math.max() ]---> Finding maximum and minimum value in array
 * [   (...variableName)  ]   copying and element without changing the orginal one
 */
const heights2 = [167, 190, 120, 165, 137];
function lowestNumber(number){
    const littleNumber = Math.min(...number);
    return littleNumber;
}
console.log(lowestNumber(heights2));