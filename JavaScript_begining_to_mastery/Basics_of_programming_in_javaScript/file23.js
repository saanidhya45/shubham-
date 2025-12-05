
// objects

// objects are reference type 

// arrays are good but not suffcient 
// for real world data
// objects store key value pairs
// object dont have index

// how to create objects

// const person = {name: "sanidhya",
//     age: "21"
// }
const person = {
    name: "sanidhya",
    age: 22,
    hobbies: ["sleeping", "running", "listneing","overthinking"]
}


// how to access data from the objects 
// console.log(typeof person, person);

console.log(person);

console.log(person.name);
console.log(person.age);
console.log(person.hobbies); // you can perform all the array methods on this hobbies arrays

let newarray = person.hobbies;
console.log(newarray);


// person.address = "indore";
person["address"] = "indore";

console.log(person);



// how to add key value pair to object

// person.gender = "male";
// or
person["gender"] = "male";
// console.log(person);

// there are some other methods to access data from the obects previouse we have seen the . notaion now lets see some other method

console.log(person["name"]);  // javascript m jo key hoti hai vo by default string hi hoti hain 
console.log(person["gender"]);


person["contact"] = 1561654988;
// console.log(person.contact);

console.log(person);

const about = {
    name : "john_snow",
    age : "34",
    hobbies : ["swordman","the_black"],
    address: "winterfell"
}
// now try to access the values from the obeject

console.log(about.name);
console.log(about.age);
const hobbiesarray = about.hobbies;
console.log(about.address);
console.log(hobbiesarray);

// now learn to add new key value pair inside the exsiting object

// // about["permanentaddress"] = "the wall"
// about.permanentaddress = "the wall"
console.log(about["name"]);




