
// promise chaining 


const heading1 = document.querySelector(".heading1")
const heading2 = document.querySelector(".heading2")
const heading3 = document.querySelector(".heading3")
const heading4 = document.querySelector(".heading4")
const heading5 = document.querySelector(".heading5")
const heading6 = document.querySelector(".heading6")
const heading7 = document.querySelector(".heading7")
const heading8 = document.querySelector(".heading8")
const heading9 = document.querySelector(".heading9")
const heading10 = document.querySelector(".heading10")

function changeText(element,text,color,time){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            if(element){
                element.textContent = text;
                element.style.color = color;
                resolve();
            }
            else{
                reject();
            }
        }, time);
    })
}

changeText(heading1,"one","violet",2000)
.then(()=> changeText(heading2,"two","purple",1000))
.then(()=> changeText(heading3,"three","red",1000))
// The .then() method returns a new promise each time it is called.


// Where does the returned value go?

// If you return a value (or a promise) from a .then() callback, that value is passed to the next .then() in the chain.
// In your code, each .then() returns the promise from changeText, so the next .then() waits for that promise to resolve before running. 

// 💬 Step 6: Where does the “returned value” go?

// Let’s say inside a .then() you return something:

// .then(() => {
//   return "done!";
// })
// .then((value) => {
//   console.log(value); // 👉 "done!"
// });

// Whatever you return (a value or a promise) from .then() gets passed to the next .then() as the parameter (value above).