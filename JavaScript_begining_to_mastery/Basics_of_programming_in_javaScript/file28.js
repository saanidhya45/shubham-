// object destructuring 

// const band = {
//     bandname: "led zepplin",
//     famousSong: "stairway to heaven",
//     year: 3234,
//     anotherfamounssong: "kashmir"
// };

// const bandname = band.bandname;
// const famousSong = band.famousSong;

// console.log(bandname, famousSong);

// const {bandname, famousSong,year} = band;
// console.log(bandname);
// console.log(famousSong);
// console.log(year);


// let {bandname: var1, famousSong: var2} = band;
// console.log(var1);
// console.log(var2);

// let {bandname, famousSong, ... resprop} = band
// console.log(bandname);
// console.log(famousSong);
// console.log(resprop);


// const aboutme = {
//     name: "sanidhya",
//     age: "18",
//     contact: 7489237376,
//     address: "indore",
//     graduation: "B_tech",
//     "my hobbies" : ["singing","painting","overthinking","dancing","problem_solving"]
// }

// // now we have to destructure the aboutme object 

// let {name,age,contact,...boby} = aboutme;
// console.log(name);
// console.log(age);


// console.log(boby);

// // const {name : var1, contact: var2, age: var3, address: var4, graduation: var5, "my hobbies": var6} = aboutme;
// // console.log(var1);
// // console.log(var2);
// // console.log(var6);



const aboutmike = {
    name : "michle_scoldfield",
    age : 28,
    address : "newyork",
    hobbies : ["prison_break","sketching"],
    graduation : "stuctural_engineering"
}
// now lets destructure it 

// let {name, age, address,hobbies,graduation} = aboutmike
// now i want to change the variable name while destructuring 
let {name : var1, age : var2, address : var3} = aboutmike;
console.log(var2);





