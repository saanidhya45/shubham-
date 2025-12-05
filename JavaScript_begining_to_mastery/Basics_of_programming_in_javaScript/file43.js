
// filter method 

// jo filter ka callback function hoga vo hamesha boolean value return karega 

const numbers = [1,3,2,6,4,8];

// const isEven = (num) => {
//   return num % 2 === 0;
// }

// console.log(numbers.filter(isEven))

// const newarray = numbers.filter((num) => {
//     return num% 2=== 0;
// })

const newarray = numbers.filter((num) => {
    return num% 2 !== 0;
})  // for odd numbers 
console.log(newarray);

/// sabse pehle kya hoga ki yeh filter function jo h sabse pehle iseven function me yeh 1 pass karega and then fir vo check karegga ki kya 1 even number h is yeh then it will store in the created array agar 1 even nahi to usko vo new array me add hi nahi karega  that simple 

const userCart = [
    {productId: 1, productname: "ipad", price: "100000"},
    {productId: 2, productname: "laptop", price: "12345"},
    {productId: 3, productname: "gaming_chair", price: "16000"}
]
// me chahcta hun ki mere liya ek esa array create kar ke to jo bhi product ho unki price < 100000 ho

const pricearray = userCart.filter((cartprice)=>{
     return cartprice.price < 100000;
})

console.log(pricearray);
