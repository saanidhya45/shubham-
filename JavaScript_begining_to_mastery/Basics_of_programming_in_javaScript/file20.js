
// use const for creating array 

// const pi = 3.14;

// pi = 12;
// console.log(pi); this will give error same stuff do with the array

// main array is stored in heap memory ["apple", "mango"] 0x11  

const fruits = ["apple", "mango"]; // ox11
fruits.push("banana");
console.log(fruits);

// how it is pushing in constant 
// we are not changing address of any array  arrays method will easily work on the const 

// means jab bhi koi bhi reference type use karunga tab const use karunga 

let heores = ["homelander", "johnsnow", "whalterwhite", "eleven"];

let index = 0;
const n = heores.length;

while(index < n){
    let element = heores[index];
     console.log(element);
     index++;
}