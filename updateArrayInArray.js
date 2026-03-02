let arrayName = [
            [1, 2],    [3, 4],    [5, 6]
//   index:    0          1          2
//           0, 1       0, 1       0, 1     
];

console.log(arrayName[1][0]);
arrayName[1][0] = 99;
console.log(arrayName[1][0]);
console.log(arrayName)
