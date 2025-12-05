
/// block scope vs function scope
// let and const are block scope
// var is function scope
// {
//     const firstName = "sanidhya";
// }
// // console.log(firstName);

// {
//     var secondName = "sonu_sharma";
// }

// console.log(secondName);
let firstName = "garima";
const myfunction = () => {
    if(true){
        let firstName = "sanidhya";
        console.log(firstName);
    } 
    console.log(firstName);
    
}
myfunction();

// default parameters 

const addTwo = (a, b) => {
    return a + b;
}