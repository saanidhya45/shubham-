// synchronous programming vs asynchronouns programming
// synchrounous programming
// js is a synchrounous programming langaue and only single threaded language 

// console.log("script start");

// for(let i=1; i<10000; i++){
//     console.log("inside the loop");
// }
 // this script end code will not terminate untill my for loop ends kind of it is blocking my 
// code jab tak loop khatam nahi hoga yeh print nahi hoga 


// in synchrounous programming out code could block
// javascript a synchronous programming language in itself 

// setTimeout 
console.log("script start");

function hello(){
    console.log("hello world");
}

// setTimeout(hello,1000); // yeh to thousand or 1000 main diya h setTimeout me yeh minimum  time delay hain itna to wait karna hi padega and jyada bhi time lag skta hain to basically yeh minium ultimately yeh jo code hain mera aage wala code block nahi kar raha hain and yeh return m id deta hain lets underStand what is a id 
const id = setTimeout(()=>{
    console.log("insided setTimeout")
},1000)
console.log("timeout id is ", id);
console.log("clearing time out")
clearTimeout(id);
console.log("script end");