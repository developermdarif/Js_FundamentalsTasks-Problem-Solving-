function count_Binary(binaryString){
// console.log(count_Binary());
let binaryLength = [];
// const binaryString = '10100010';
for(const binary of binaryString){
    // console.log(binary);
    if(binary == 0){
        // console.log(binary);
        binaryLength.push(binary);
    }
    /**
     * if you use 
     * (=) ---> assign value
     * (==) ---> equal
     * (===) ---> equal + data type same
    */
}
const count = binaryLength.length;
return count;
};
let a = '0010111000011100';
/**
 * ami jodi function a number dataType pathai taila cholva nh
 * because funtion ta string dataType ar jonno
 * ar string base kora e loop ta chalaice
*/

console.log(count_Binary(a));