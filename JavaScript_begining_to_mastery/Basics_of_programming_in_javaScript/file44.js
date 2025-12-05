
// reduce method 

const numbers = [1,2,3,4,5,10];

// aim : mera jo aim h in sabhi number ka sum karna hai 

const sumofall = numbers.reduce((acuumualtor,currentvalue)=>{
    return acuumualtor + currentvalue
},100);
// now mery accumulator ki value ho jaygi 100 AND currentvalue 1 se start hogi 
// console.log(sumofall);

//  accumaulator, currentvalue, return 
//  1              2             3
//  3              3              6
//  6              4              10
// 10              5               15 
// 15              10              25 

// so this is how reduce method working in js 

// 
const userCart = [
    {productId: 1, productName: "mobile", price: 12000},
    {productId: 2, productName: "laptop", price: 70000},
    {productId: 3, productName: "gaming_chair", price: 16000},
]

const total = userCart.reduce( (accumaulator,currentproduct) => {
    return currentproduct.price + accumaulator
},0)

console.log(total);


/// total price/ accumulate  currentvalue   return 
 //   0                           12000       12000
 // 12000                       70000         82000
 // 82000                    16000           98000