/**
 * Nested if ar joss use dakhlm
 * *****************
 * Parent (if) true hoila vitora jaba 
 * than Child (if) normally kaj korva.
 * 
 * 
 * jinis ta onak ta multiple conditon ar moto mona hoccha 
 */

let myScore = 80;
let friendScore = 81;

if(myScore > 80){
    if(friendScore > 80){
        console.log("Let's go for a lunch.");
    }
    else if(friendScore < 80 && friendScore >= 60 ){
        console.log("Good luck next time.");
    }
    else if(friendScore < 60 && friendScore >= 40 ){
        console.log("Keep your friend's message unseen.");
    }
    else{
        console.log("Block your friend")
    }    
}
else{
    console.log("Go to home and sleep and act sad");
}