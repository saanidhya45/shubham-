
// spread operator

// const array1 = [1,2,3];
// const array2 = [5,6,7];

// // const newarray = [...array1, ...array2, 34,343,34234];
// // const newarray = [..."abc"]

// const newarray = [..."123456765"]
// console.log(newarray);


// spread operator in objects

const obj1 = {
    key1: "value1",
    key2: "value2",
    key3: "value6"
}
const obj2 = {
    key4: "value4",
    key5: "value5",
    key6: "value6"
}
 
// let aapko clone karan ho to aapne array me kiya same kar skte hain 
// const newobject = {...obj1, ...obj2, key69: "value69"}

// const newobject = {..."abcdefghijklmnopqrstuvwxyz"}

// console.log(newobject);

// let suppose you have to clone this object 

const newobject = {...obj1,...obj2, keyvalue : "68"}
console.log(newobject);
