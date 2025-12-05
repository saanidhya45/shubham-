
// object inside array
// very useful in real world application
/// lets appko ek array banana h and usme aapko users ki information use karni hain
// 

const users = [
    {userid : 1 , firstname : "sanidhya", age : "23"},
    {userid : 2 , firstname : "shuubham", age : "2"},
    {userid : 3 , firstname : "suvesh", age : "23"}
]

// const [user1, user2, user3] = users
// console.log(user1.userid);
// console.log(user1.firstname);
// console.log(user1.age);

// it is only destructuring the whole object keepping inside the array now i just want to destructure only the first name
 
let [{firstname},{userid},{age}] = users;

console.log(firstname);
console.log(userid);
console.log(age);
