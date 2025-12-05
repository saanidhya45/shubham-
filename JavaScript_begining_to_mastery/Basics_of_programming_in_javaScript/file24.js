
// difference between dot and bracket notation
const key = "email";
const person ={
    name: "sanidhya",
    age : 22,
    // person hobbies: // this is somthinig not allowed
    "person hobbies" : ["guiter", "sleeping", "litsening"]
}

// console.log(person["person hobbies"]);

// person.key = "sonujalwar012@gmail.com";
// console.log(person);

// mujhe key ki value ki name ki variable se uthani hai 
// so we can do somthing like that 

// person[key] = "sonujalwar@";
// console.log(person);

// now it will work fine
// now i want to add an key
person[key] = "sonujalwar012@gmail.com"
console.log(person);
