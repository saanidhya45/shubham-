
// for of loop in array

const fruits = ["apple","mango","grapes","fruit5"];
const fruits2 = [];

for(let fruit of fruits){
    fruits2.push(fruit.toUpperCase())
}

console.log(fruits2)

// for in loop 

for(let index in fruits){
    console.log(fruits[index]);
    
}