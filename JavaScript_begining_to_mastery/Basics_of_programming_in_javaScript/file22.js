
/// array destructuring 
// const myArray = ["value1", "value2"];

// let myvar1 = myArray[0];
// let myvar2 = myArray[1];

// console.log("value of myvar1", myvar1);
// console.log("value of myvar2", myvar2);

// this is not suitable methode to destructure of array yeh array ka size to 2 hai to mene do variable banaliya what if my array size is of more than 1000 


// const myArray = ["value1", "value2"];

//  let [myvar1, myvar2] = myArray;

 // isse kya hoga ki jo mera myarray name ka array h uske first index p jo bhi h vo myvar1 me store ho jayega and jo myarray uske second index p jo bhi h vo myvar2 me store ho jayega 

//  console.log(myvar1);
//  console.log(myvar2);
 
// const heores = ["johnsnow", "homelander", "walterwhite","professor","eleven"];

// let [hero1, hero2, hero3, hero4, hero5] = heores;

// console.log(hero1);
// console.log(hero2);
// console.log(hero5);

// one more case 

// const heores = ["johnsnow", "homelander", "walterwhite",];

// let [hero1, hero2 ] = heores;
// jese ki hero1 me to johnsnow store ho gaya and i want that hero2 m homelander na store hoke walterwhite store ho to kya karenge iske liye aapko kuch nahi karna bs aapko 1 index skip karna ha  

// let [hero1, ,hero2 ] = heores;
// let [hero1 hero2] = heores;
// console.log(hero1);
// console.log(hero2);

const heores = ["johnsnow", "homelander", "walterwhite", "eleven", "proffesor"];

let [hero1, hero2, hero3, ...newheros] = heores;

console.log(newheros);

// hero1 me johnsnow store ho gaya hero2 me homelander store ho gaya hero3 m walterwhite store ho gaya and the res of the heros newhores name k array me jake store ho gaya


const numbers =[1,2,3,4,5,6,7,8,9,10];

let [num1,...numarray] = numbers;
console.log(num1);
console.log(numarray);


let newarray = ["this","is","my","array","and","very","userful"];

let [item1, item2,item3,...extraarray] = newarray;
console.log(item1);
console.log(item2);
console.log(item3);
console.log(extraarray);



const n = [1,2,3,4,5,6,7,8,9,10]
let [n1,n2,...narray] = n

console.log(narray);



