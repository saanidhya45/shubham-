

// function myFunc(){
//     console.log(this)
// }

// // and when i call this function this will print the window object

// myFunc(); 

function hello(){
    console.log("hello world");

}


    function  about(hobby, favMusician){
        console.log(this.firstName, this.age, hobby, favMusician);
    }
// call apply and bind 

const user1 = {
    firstName : "sanidhya",
    age : 8,
}

const user2 = {
    firstName : "mohit",
    age : 9,
}

// dekho isme abhi kya ho raha hain ki user2 m main abhi koi abhi about key or function declare nahi kiya hain but main user2 ka firstname and age print karwana chahata hun without declaring the about key and function ultimatelly i just want to borrow it from the user1 about method 

// user1.about.call(user2, "guiter", "arjit") // when you are writing a call then you have to define that for which user or object ke liye app about method call karwana cha rahe hon 
// about.call(user2,"guiter","arjit_singh")

//apply and call are almost same 
// bs jp apan call me yeh jo arguments h vo alag alag pass kar rahe hain na usko ek list m pass kar skte hain he let see through examples 

// about.call(user2, ["guiter", "arjit_singh"])


// bind --> nothing just it returns me a function which i can store it for the future

const func = about.bind(user2, "guiter", "arjit_singh")