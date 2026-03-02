const manous = {
    color: "Black",
    height: 48,
    weight: 60,
    passion: 'Student',
    institude: 'DMRC',
    "University Subject":'Physics',
    location:{
        present: "Narayanganj",
        permanent: "Kabar",
        subject: ['Physics','Chemestry','Biology','Math','Higher Math'],
    }
    
};


// console.log(manous['University Subject']);

// console.log(manous.subject);
// console.log(manous.subject[3]);
console.log(manous['location'].subject[4]);
console.log(manous.location['subject[0]']);  // output : undefine
console.log(manous.location['subject'][0]);

/**
 * Object ar nich kiso normal property dila error maray
*/


/**
 * Bracket notation ar formate [''] / [""]
 * without quotation it will be not work properly
 * 
 * ******************Very Very important***************
 * object property name ka akta variable ar modda diya 
 * variable name diya access korta chaila ---> objectName[''] dila output: undefined
 * karon quotation ar modda property name lakhay 
 * jodi ami variable name lakhi quote ar modda javascript mona korva property name voltace
 * solution-----------> objectName[variableName]
*/
