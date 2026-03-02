const friends = ['rahim', 'robin', 'rafi', 'ron', ];

function lowestName(names){
    let littleName ="";
    for(i=0; i < names.length; i++){
        if(names[i].length < littleName.length){
            littleName = names[i]
        }
    }
    return littleName;
}
console.log(lowestName(friends))