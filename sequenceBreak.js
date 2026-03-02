let n = 4;
for(i = 1; i <= 100;i++){

    // console.log(i);
    /**
     * Math.sqrt(i) --> Ai function ta rootover ar kaj koray
     * Number.isInteger() --> ai function ta cheack kora result ta whole number ke nh [integer]
     * i !==1 --> i ta 1 nh 
    */
    if(Number.isInteger(Math.sqrt(i)) && i!==1){
        // break;
        console.log("yes I got it",i);
    }
}