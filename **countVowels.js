function countVowel(sentence){
    let modifiedSen = sentence.toLowerCase();
    const vowels =['a','e','i','o','u'];
    const vowelContainer =[];
    for(const cheracter of modifiedSen){
        if(vowels.includes(cheracter) === true){
            // console.log(cheracter);
            vowelContainer.push(cheracter);
        }
    }
    let output = vowelContainer.length;
    return output;
};

let demo = 'This is what I invented to count vowels'
console.log(countVowel(demo));