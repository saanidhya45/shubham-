
// // maps
// // map is an iterable

// // store data in ordered fashion 
// // store key value pair (like objects);
// // duplicates keys are not allowed like objects


// // different between maps and objects

// // objects can only have string or symbol as key

// // in maps you can use anything as key 
// // like array, number, string 

// // const person = {
// //     firstname: "sanidhya",
// //     age: "34",
// //     address: "indore"
// //     1:"one"
// // }

// // console.log(person["address"]);
// // //  keys are always in string or in symbol

// // console.log(person.age);

// // key value pair

// // const person = new Map();
// // // now lets see how can we add key value pairs in map
// // person.set('firstname','sanidhya');
// // person.set('age',7);
// // person.set(1,1);
// // // how to access key value pair from person map

// // // console.log(person.get('firstname'));
// // // console.log(person.keys()); // it will give all the keys of person

// // for(let key of person.keys()){
// //     console.log(key);
    
// // }

// // for(let key of person.keys()){
// //     console.log(person.get(key));
    
// // }
// // console.log(person);


// // // it is iterable // because we can use direct for of loop in map as welk

// // for(let [key,value] of person){
// //     // console.log(Array.isArray(key)); 
// //     console.log(key,value);
    
// // } 
// // const person = new Map([['firstname','sanidhya'],['age','23']])
// // console.log(person);

// /// lets see some realisting example

// const person1 = {
//     id: 1,
//     firstname: "harshit"
// }
// const person2 = {
//     id: 2,
//     firstname: "harshita"
// }

// const extrainfo = new Map();


// extrainfo.set(person1,{age: 8, gender: "male"});

// extrainfo.set(person2,{age: 45, gender: "female"});
// // console.log(userInfo);
// // i want the age and the gender of the person1

// // console.log(extrainfo);
// // console.log(person2.id);
// // console.log(person2.ag)
// console.log(extrainfo.get(person1).gender);

// console.log(extrainfo.get(person2).gender);








// // key value pair add karni hain map m 

// // lets first create a map 
const person = new Map();
person.set('firstName', 'sanidhya');
person.set('age', 7);
person.set(1,'one');
person.set('address','indore');
console.log(person);
console.log(person.get('address'))
console.log(person.keys());

for(let key of person.keys()){
    console.log(person.get(key))
}

for(let [key,value] of person){
    console.log(key,value);
    
}


// lets see some realistice example

const maap = new Map([['firstName', 'harshit'],['age','23']]);

console.log(maap);


const person1 = {
    id: 1,
    firstName : "sanidhya"
}


const extraInfo  = new Map();

extraInfo.set(person1, {age : 8, gender : "male"});

console.log(person1.id);
console.log(extraInfo.get(person1).gender)