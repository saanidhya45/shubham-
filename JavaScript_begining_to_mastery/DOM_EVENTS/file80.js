
// hume change button pr click karna hain and body ka color jo hain vo change krna hain


// const button = document.querySelector(".first_btn");
// const body = document.body
// function randomColorGenerator(){
    /// math.random() // generates random number betwenn 0 to 1 everytime
    // if i want to generate random number between 1 to 10 then mutliply it by 10 then i will give me the random number between 1 to 9 everytime 
    // similarity if i want the random numnber between 0 to 265 it will generate the number every time randomyly 

//     const red = Math.floor(Math.random() * 256);
//     const green = Math.floor(Math.random() * 256);
//     const blue = Math.floor(Math.random() * 256);

//     const randomColor = `rgb(${red},${green},${blue})`
//     return randomColor
// }
// button.addEventListener("click",function(){
    
//     const randomC = randomColorGenerator();
//     body.style.backgroundColor = randomC
// })

document.addEventListener("DOMContentLoaded", function() {
    const button = document.querySelector(".first_btn");
    const body = document.body;
    function randomColorGenerator(){
        const red = Math.floor(Math.random() * 256);
        const green = Math.floor(Math.random() * 256);
        const blue = Math.floor(Math.random() * 256);
        return `rgb(${red},${green},${blue})`;
    }
    button.addEventListener("click", function(){
        body.style.backgroundColor = randomColorGenerator();
    });
});
// every time click karne par random color generate hp