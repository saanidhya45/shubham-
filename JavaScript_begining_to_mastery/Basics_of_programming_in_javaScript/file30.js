// nested destructuring

// const users = [
//    {userId: 1, firstName: "sanidhya", gender: "male"},
//     {userId: 2, firstName: "nikhil", gender: "male"},
//     {userId: 3, firstName: "harshit", gender: "male"}
// ]

//  const [user1, user2, user3] = users;

//  console.log(user1);

const [{firstName} , , {gender}] = users;
console.log(firstName);
console.log(gender);
// const [{firstName: user1firstname, userId,gender: usergender}, , {gender}] = users;
// console.log(user1firstname);
// console.log(userId);
// console.log(usergender);

 
const userCart = [
    {productId: 1, productName: "laptop",price: "34534"},
    {productId: 2, productName: "gaming_chair",price: "1600"},
    {productId: 3, productName: "Ipad",price: "70000"}
]

// const [,{productId: id, productName: name, price: price}] = userCart;
// console.log(price);

// const [, , {productId: id, productName: name, price: productprice}] = userCart;
// console.log(productprice);
// console.log(name);

// now what i want that 1 and 3 me se product name chaiey
const[{productId: id1}, , {productId: id2}] = userCart;
console.log(id1);
console.log(id2);



// lets me 2 item object me se productid product name and price chaht


const users = [
   {userId: 1, firstName: "sanidhya", gender: "male"},
    {userId: 2, firstName: "nikhil", gender: "male"},
    {userId: 3, firstName: "harshit", gender: "male"}
]

console.log(users);

