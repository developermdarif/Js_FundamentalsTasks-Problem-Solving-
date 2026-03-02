function longestWord(sentence){
    let word = sentence.split(" ");
    // console.log(word);
    let boroWord = '';
    for(i=0; i < word.length; i++){
        if(word[i].length > boroWord.length){
            boroWord = word[i]
        }
    }
    console.log(boroWord);
};

let sentence = 'I am learning Programming to become a programmer';
longestWord(sentence);