const statement = 'I am a hard working person';


let reversedContainer = '';
for(i=0; i<statement.length; i++){
    // console.log(i);
    let character = statement[i];
    // console.log(character);
    reversedContainer = character + reversedContainer;

    // reversedSentence.unshift(character);
    /**
     * string ar modda function--> shift(),unshift(),push(),pop() chola nh
    */

}
console.log(reversedContainer);