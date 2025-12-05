
// every method
const numbers = [2,4,6,8,10];

// mujhe check karna hain ki iss array m jitne bhi elements hai vo kya sarre ke saare even hain

// jo yeh call back function h vo kya return kar raha h yaa to true yaa to false it will so is numbers k array me se merko ek bhhii odd number dikha gaya to false return kardega and agar ssaar numbers true hue to hi true return karega 

const ans = numbers.every((number) => {
    return number%2 === 0;
})


console.log(ans);

// lets see some realistic example

const userCart = [
    {productId: 1, productName: "mobile", price: 12000},
    {productId: 2, productName: "laptop", price: 22000},
    {productId: 3, productName: "air_conditioner", price: 10000}
];

// checekk every product price < 30000 if it is then it will return me true value if not then it will return me a false

const result = userCart.every((cartItem) =>{
      return cartItem.price < 30000;
})

console.log(result);

// now it is working find and correctly 


