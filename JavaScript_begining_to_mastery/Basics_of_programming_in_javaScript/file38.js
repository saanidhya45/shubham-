
/// callback functions


// let me myfunction m kuch bhi argument pass karta hun to vo meri a ki value ka type ho jata hai lets understand with an example

// if i pass an array to the argument the my a will treat as an array 
// if i pass an string to the argument then my a will treat as an string
// if i pass an obh to the argument then my a will treat as an object 

// if i pass an function to the argument then my a wil treas as an function let see


const myfunct2 = (name) => {
    console.log("insider my func 2");
    console.log(`your name is ${name}`);
    
}

const myfunct = (callback)=>{
    console.log("hello there i am a func and i can..");
    callback("sanidhya");
}


myfunct(myfunct2)
