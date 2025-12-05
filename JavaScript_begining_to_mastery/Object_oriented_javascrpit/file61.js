
/// arrow function 

// const user1 = {
//     firstName : "sanidhya",
//     age : 8,
//     about: () => {
//         console.log(this.firstName,this.age);
        
//     }
// }
// user1.about();
// giving me defined because arrow function k inside jo this hota hain vo apne surroundings se leta hain 

// const user1 = {
//     firstName : "sanidhya",
//     age : 8,
   
//     about : function (){
//         console.log(this.firstName, this.age); 
//     }
// }

const user1 = {
    firstName : "sanidhya",
    age : 8,
   
    about(){
        console.log(this.firstName, this.age); 
    }
}
user1.about(user1);