
// map method 
// it will take also callback function as an input

// map funtion will always create a new array 
// and you have to return always in arary
// const numbers = [3,4,6,1,8];
// const myfunction = (num) =>{
//     return num*num;
// }
// const sqaurenumber = numbers.map(myfunction);
// console.log(sqaurenumber);

// const sqaurenumber = numbers.map(function(num){
//     return num*num;
// })

// const sqaurenumber = numbers.map((num) =>{
//     return num*num;
// })
// console.log(sqaurenumber);


const users = [
    {firstName: "sanidhya", age: 23},
    {firstName: "sonu",age:12},
    {firstName: "aryan", age: "34"},
    {firstName: "monu",age: "25"}
]

const firstnamearray = users.map((userfirstname) => {
     return userfirstname.firstName
})

const nameAndage = users.map((nag)=>{
    return `${nag.firstName},${nag.age}`
})
console.log(firstnamearray);
console.log(nameAndage);




/// lets deal with an real world examples
// let suppose i have some real world user data

const userDate = [
    {userId: 1, userName:"sanidhya", age : 23},
    {userId: 2, userName:"shubham", age : 44},
    {userId: 3, userName:"suvesh", age : 34},
]

// i want to store all the usersname in a separeter array and with userid and age as well
 

const Namearray = userDate.map((user)=>{
    return user.userName
})

console.log(Namearray);
