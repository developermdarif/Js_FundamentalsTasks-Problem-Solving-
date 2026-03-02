function cheacking(number){
    if(number%2 ===1 ){
        console.log('This is a odd number',number);
        return number*2;
    }
    else{
        console.log('This is a even number',number);
        return number/2;
    }
}

console.log(cheacking(50));
// console.log(cheacking(50)+cheacking(25));