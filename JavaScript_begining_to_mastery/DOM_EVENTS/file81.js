
const Button = document.querySelector(".first_btn");
const body = document.body
const currentColor = document.querySelector(".current_color")
console.log(currentColor);

function randomColorGenerator(){
    const red = Math.floor(Math.random() * 256)
    const green = Math.floor(Math.random() * 256)
    const blue = Math.floor(Math.random() * 256)

    return `rgb(${red},${green},${blue})`
}

Button.addEventListener("click", function() {
    const color = randomColorGenerator();
    body.style.backgroundColor = color;
    currentColor.textContent = color
});
