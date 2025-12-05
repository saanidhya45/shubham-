

const numbers = [1,2,34,4]

// numbers.forEach(function(num,index){
//     console.log(`the index is ${index} and the number is ${num * 2}`);
// })

numbers.forEach((num,index)=>{
    console.log(`index is ${index} and the number is ${num * 3}`);
})

const userCart = [
    {userId : 1 , username : "sanidhya", age : "23"},
    {userId : 2 , username : "shubhma", age : "33"},
    {userId : 3 , username : "suvesh", age : "44"}
]

userCart.forEach((user)=>{
    console.log(`firname of user ${user.username} and there age is ${user.age}`);
    
})