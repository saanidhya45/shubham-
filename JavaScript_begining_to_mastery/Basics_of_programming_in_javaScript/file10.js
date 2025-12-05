
// undefined
// null

// let firstName; // if you have created an variable but have no assigned any value to it then it will give you undefined
// firstName = "sanidhya jalwar";
// console.log(typeof firstName, firstName);

// null ka matlab null kuch nahi 0 ka matlab 0

let myVariable = null;
console.log(typeof myVariable); // it giving me the object but it should have give me null as i am checking type of the myVariable (its kind of bug you can say that)

// Bigint == just recently launched

// let myNumber = 123;
// console.log(myNumber);
// maximum number you can store in javaScript is 
// console.log(Number.MAX_SAFE_INTEGER);

// now if you want to store greater than the max_safe_interger

// then here comes the bigint

let myNumber = BigInt(4524545245243545464564562344565443663456546);

console.log(myNumber);

// there is one more way to use bigint

let sameMynumber = 123n;

console.log(typeof sameMynumber);

console.log(myNumber+ sameMynumber);








