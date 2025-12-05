
// Keypress event
// mouseover event

// let suppose mene koi bhi button press kiya hua hain 
// to main pata laga saku ki maine konsa button press kiya hain for that i can use a keypress event


const body = document.body;
const mainButton = document.querySelector(".btn1")
// body.addEventListener("keypress",(e)=>{
//     console.log(e.key)
// })

mainButton.addEventListener("mouseover", ()=>{
    console.log("moverover even occurred")
})


mainButton.addEventListener("mouseleave", ()=>{
    console.log("mouseLeaeve event occurred")
})