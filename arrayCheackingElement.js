/**
 * include() ta case sensitive. Spelling thik nh hoila bash [False] .
 */

let books = ['frictional', 'nonfrictional','mojar', 'bamojar', 'javascript', 'Python', 'Html'];
console.log(books.includes('Python'));


// Using include() + condition

if(books.includes('javascript')){
    console.log("The book is here");
}
else{
    console.log("The book is not available");
}