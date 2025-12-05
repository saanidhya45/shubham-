
// // setInterval

// // console.log("script start");

// // setInterval(() => {
// //     let total = 0;
// //     for(let i=0; i<100000000; i++){
// //         total += i;
// //     }
// //     console.log(total);
    
// //     console.log(Math.floor(Math.random() * 10))
// // }, 500);

// // console.log("script end");

// // har ek second m backGround color change karna hain body ka
// const body = document.body;
// // console.log(body);
// let button = document.querySelector("button")

// function randomColorGenerator(){
//     const red = Math.floor(Math.random() * 256)
//     const green = Math.floor(Math.random() * 256)
//     const blue = Math.floor(Math.random() * 256)
//     return `rgb(${red},${green},${blue})`
// }

// const intervalId = setInterval(() => {
//     body.style.backgroundColor = randomColorGenerator();
// }, 1500);

// // when i clikc the stop button then my color should generating // and jo setInterval hena vo bhi mujhe ek id provied karta hain and i can stop this setInterval function using this given id using clearInterval function which stops the current setInterval function

// button.addEventListener("click",function(e){
//     clearInterval(intervalId);
//     button.textContent = body.style.backgroundColor
// })


function randomColorGenerator(){
    const red = Math.floor(Math.random() * 265)
    const green = Math.floor(Math.random() * 265)
    const blue = Math.floor(Math.random() * 265)

    return `rgb(${red},${green},${blue})`;
}

const body = document.body;

const button = document.querySelector(".btn");
console.log(button);



const id = setInterval(() => {
    const color = randomColorGenerator();
    body.style.backgroundColor = color;
}, 1000);

button.addEventListener("click", () =>{
    button.textContent = body.style.backgroundColor;
    clearTimeout(id)
})