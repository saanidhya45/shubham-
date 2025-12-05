
/// some method

const numbers = [3,3,9,9];

//  kya ek bhi number esa hai jo even hai is array me 
/// agar ek bhi even hua to vo mujhe true return kardega bhale kitni bhi even ho merko sirf 1 se hi matlab hai

// const isEven = (num) => {
//     return num%2 === 0;
// }

const ans = numbers.some((num) => num%2 === 0);
console.log(ans);


/// lets se some realistic example


const userCart = [
    {productId: 1, productName: "mobile", price: 12000},
    {productId: 2, productName: "gaming_chair", price: 22000},
    {productId: 3, productName: "tv", price: 35000},
    {productId: 4, productName: "mackbook", price: 250000}
];

// i have to check ki koi esa product h mere cart me jiski keemat 1 lakh se uper jaa rahi 

const result = userCart.some((cartitem) => {
    return cartitem.price > 100000;
})

console.log(result);
