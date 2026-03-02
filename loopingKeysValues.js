let myObject = {
    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true,
};

// console.log(typeof myObject);
// console.log(typeof myObject.name);


let items = Object.keys(myObject);

for(let item of items){
    let value = myObject[item];
    let type = typeof myObject[item];
    
    console.log("Key:",item,'|','values:',value,'|','Type:',type,);
    /**
     * how to put object property name in a variable and use it to asscess the property value?
    */
}


// console.log(myObject.name);
// console.log(myObject.age);
// console.log(myObject.city);
// console.log(myObject.isStudent);