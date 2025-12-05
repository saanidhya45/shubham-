
// find method

// it will also take array as a call back fucntion
// 

const myArray = ["hello","cat4","dog","lion"];
// const islength = (word) =>{
//     return word.length === 3;
// }

// console.log(islength("sand"));



const ts = myArray.find((word) => {
    return word.length === 3;
});
// jo bhi first string milegi jiski length 3 hogi wahi return kardega and it wont go further for checking 

console.log(ts);

const users =[
    {userId : 1, userName: "sanidhya"},
    {userId : 2, userName: "harshit"},
    {userId : 3, userName: "nitish"},
    {userId : 4, userName: "mohit"},
    {userId : 5, userName: "aaditya"}
];

// mujhe vo user chaiye jiski userId ho 3
const thatuser = users.find((it) => {
    return it.userId === 3;
})

/// because every user have some unique id

console.log(thatuser);

