function make_avg(arrray,length){
    let sum = 0;
    for(num of arrray){
        sum = num + sum;
    }
    // console.log(sum)
    // console.log(length)
    return sum/length;
}

let a = [1,2,5165,5644,51,541];
console.log(make_avg(a,a.length));
