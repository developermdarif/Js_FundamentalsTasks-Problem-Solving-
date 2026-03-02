/**
 * how to use variable in console.log :   `console inside`  ,   ${variable name} 
 */
let age = 17;
let passion = "student";

let ticketPrice = 800;



if(age < 10){
    console.log("Ticket price is free.");
}
else if(age >= 60){
    let discountPrice = ticketPrice * 15 / 100;
    ticketPrice = ticketPrice - discountPrice;
    console.log(ticketPrice);
}

// Jahato ai jaigai comparision ta passion niya tai alada kora fallam nested diya

// else if(passion == "student"){
//     let discountPrice = ticketPrice * 50 / 100;
// ticketPrice = ticketPrice - discountPrice;                       
//     console.log(`Please give ${ticketPrice} taka`)
// }

else{
        if(passion == "student"){
            let discountPrice = ticketPrice * 50 / 100;
            ticketPrice = ticketPrice - discountPrice;
            console.log(`Please give ${ticketPrice} taka`)
        }
        else{
             console.log(ticketPrice);
        }

}