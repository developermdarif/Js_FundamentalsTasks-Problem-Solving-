
function longestWord(sentence){
    updatedSentence = sentence.split(" ");
    // console.log(updatedSentence);

    let highestLength = updatedSentence[0].length;
    let highestIndex;

    for(const word of updatedSentence){
        // console.log(word);
        let index = updatedSentence.indexOf(word);
        let length = word.length
        //    console.log(length,index);
        if(length > highestLength)
            highestLength = length;
        // console.log(word)
            highestIndex = index;
    }
    
    console.log(highestLength)
    // console.log(highestIndex)
    // const highestWord = updatedSentence[highestIndex];
    // return highestWord;
}
let sentence = 'I am learning Programming to become a programmer';
// console.log(sentence.split(" "));
longestWord(sentence);
// console.log(longestWord(sentence));