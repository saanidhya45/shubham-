
// // how to clone array

// // clone means creating the exact copies but when i do or change something in the array1 then it should not be change in array two this is what the clone means 


// // hot to concatente two arrays

// // let array1 = ["item1","item2"];
// // let array2 = ["item1","item2"];;
// // array1.push("item3");
// // console.log(Array.isArray(array2))

// // clone ? 
// // array2 = ["item1", "item2"] one of the ways you can clone the array

// // using slice method

// let array1 = ["item1", "item2"];
// let array2 = array1.slice(0);

// console.log(array1 === array2); // now there are two differnent array we have create in heap

// // another method

// let arr1 = ["item1", "item2"];
// let arr2 = [].concat(arr1);

// console.log(array1 === array2);

// // this can be one of the way to create array

// // new method to create or cloning the array using spread operator

// let newarray1 = ["item1","item2","item3"];

// let newarray2 = [...newarray1];

// console.log(newarray1 === newarray2);

// /// slice method is one of the good ways 


// // let str1 = ["item1", "item2", "item3"];
// // let str2 = str1.slice(0).concat(["item4","item5"]) // whats happening here array2 me pehle array1 ke to sare element copy ho gaye and than addttional push karne ky liye
// let somearraya = ["item1","item2","item3"];
// let newsome = somearraya.slice(0).concat(["item"])
// console.log(newsome);


// // let str1 = ["item1", "item2", "item3"];
// // let str2 = [].concat(str1,["item4","item5"]);


// let str1 = ["item1", "item2", "item3"];

// let onemorearray = ["item6","item7"];
// let str2 = [...str1, "item4", "item5", ...onemorearray];

// console.log(str2);



// // slice methode

// // let heroes1 = ["homelander", "johnsnow", "jaimelanister","tyrion"];
// // let heroes2 = heroes1.slice(0);

// // concat method 
// // let heroes1 = ["homelander", "johnsnow", "jaimelanister","tyrion"];
// // let heroes2 = [].concat(heroes1);

// // console.log(heroes2);

// // spread operator 


// let heroes1 = ["homelander", "johnsnow", "jaimelanister","tyrion"];
// let midheros = ["black_widow", "black_panther","hulk"]
// let heroes2 = [...heroes1,"ironman", "captain_America",...midheros];
// console.log(heroes2);


// // so this is how we use a spread operator to clone the array 

// // slice method


// cloning the array with different different methods

let arr1 = ["johnsnow","walterwhiter","homelander"];

// spread operator );
let arr2 = arr1.slice(0).concat("link_burrows","everthing")
console.log(arr2);

