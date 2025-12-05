
//// sort method
// ASCII Table
// char: ascii value


// '0' : 48
// '1' : 49
// '2' : 50
// '3' : 51
// '4' : 52
// '5' : 53
// '6' : 54
// '7' : 55
// '8' : 56
// '9' : 57

// ':' :58

// 'A' - 65 , 'B' - 66 ans so on to 'Z' - 90
// 'a' - 97 , 'b' - 98 and so on to 'z' - 122

// sort

// 5,9,1200,400,3000
// 5,9,400,1200,3000 (expected)

// there is method in js for sorting  
// javascript m agar me sorting method use karta hun to vo mujhse as a string treat kartin h and then fir uske hisab se sorting hoti hai

// const numbers = [5,9,1200,400,3000];

// ["5","9","1200","400","3000"]
// now for sorting the string we use the asciii code
// ["53","57","49","52","51"] // now it see the smallest number in the ascii string then it sort according to it 

// numbers.sort();
// console.log(numbers);

//  [ 1200, 3000, 400, 5, 9 ] 
/// this sort method changes this array mean its mutable
// js isko numbers smjh k sort nahi kar raha isko vo string smjh k sort kar raha 

// const userNames = ['ABCD','abcd','mohit','priyanshy','zaira'];
// userNames.sort();
// console.log(userNames);



// const numbers = [5,9,1200,400,3000]; // now i want the numbers to sort as expected

// numbers.sort((a,b) =>{
//     return a-b;
// })

// same for decending order

// numbers.sort((a,b) =>{
//     return b-a;
// })

// console.log(numbers);

// how?
// 1200, 400
// a-b --> positive (greater than 0)//
// a-b == 800
/// so it wiill 400, 1200 
// 
/// a-b --.=> negetive
// 5 - 9 == -4
// 5 9 

/// price lowtoHigh or HightoLow

const products = [
    {productId: 1, productName: "p1", price: 300},
    {productId: 2, productName: "p2", price: 3000},
    {productId: 3, productName: "p3", price: 200},
    {productId: 4, productName: "p4", price: 8000},
    {productId: 5, productName: "p5", price: 500},
]

// you have to sort the products in low to high just like we apply sort method in ecomerce app like flipcart or amazon

// products.sort((a,b)=>{
//   return a.price - b.price;
// })
// it has some problem its changing my entire prduct
// which i really dont want 

const cloneproducts = [...products];
cloneproducts.sort((a,b) => {
    return a.price-b.price
})
console.log(cloneproducts);


const usercart = [
    {userid : 1, productName: "gaming_laptop", price : 100000},
    {userid : 2, productName: "macbook", price : 90000},
    {userid : 3, productName: "gaming_chair", price : 10000},
    {userid : 4, productName: "backpack", price : 100},
    {userid : 5, productName: "Iphone", price : 150000},
]
// now i want to sort the entire usercart according to their price section 

const clonearray = [...usercart]

console.log(clonearray.sort((a,b)=>{
    return a.price - b.price;
}));
