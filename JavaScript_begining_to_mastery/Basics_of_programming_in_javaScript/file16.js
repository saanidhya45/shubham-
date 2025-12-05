
// array push pop  // exactly works same as vectors in c++ 

// array shift unshift

let fruits = ["apple", "mangoes", "grapes"]; // array is mutable it will change the orignale array 

console.log(fruits);

// push

fruits.push("bananna");
console.log(fruits);

// fruits.pop();  /// yeh sirf delete hi nahi karga array me se yeh vo value apne pass store kar k bhi rakhe ,, apan kisi variable m store karwalo isko 

// console.log(fruits);

// let lastfood = fruits.pop();
// console.log(lastfood);

// unshift == it help to add element in array from starting 

let heros = ["homelander", "johnsnow", "ironman"];
console.log(heros);

heros.unshift("walterwhite");
console.log(heros);

// shift == it helps to remove element from the starting 

heros.shift();
console.log(heros);  // after this now my walterwhite goes off 

// push and pop is more faster than as compared to shift and unshift




let fav = ["steave_harrington","michle_scoldifeld","link_burrows","teddy"]
const removed = fav.pop()
console.log(removed);


// if you really want to remove an element from the existing array and from the front then use the shift and if you want to add something from the front then use the shift method
fav.unshift("john_snow")
console.log(fav);
fav.shift();
console.log(fav);
