// how to iterate object

const person = {
    name : "sanidhya",
    age : 33,
    "person hobbies" : ["guiter","sleeping","listening"]
}

// for in loop
// for(let key in person){
//     console.log(`${key} : ${person[key]}`);
// }
// console.log(Object.keys(person)); // YEH RETURN ME PERSON WALE KI ARRAYS RETURN KAR RAHA
// const newarray = Object.keys(person)
// console.log(Array.isArray(newarray));

for(let key of Object.keys(person)){
    console.log(person[key]);
    
}