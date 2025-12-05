
// methods

// what is methods
// function inside object 

// koi function agar object ke ander h to usee methods kahenge

// const person = {
//     firstname: "snaidhya",
//     age: 8,
//     about: function(){
//         console.log(`person name is ${this.firstname} and person age is ${this.age}`);
//     }
// }
function personInfo(){
                console.log(`person name is ${this.firstname} and person age is ${this.age}`);
}
const person = {
    firstname: "snaidhya",
    age: 8,
    about: personInfo
}
person.about();
// this ki jo value h vo hame basically runtime p pata lagti hain

// this jo haina yeh pura ek object hain or is object me se naa aap chahe kuch bhi utha sakte hain main firsntname utha li aap age utha k dekh skte hain 



