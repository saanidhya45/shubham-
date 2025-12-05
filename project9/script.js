
const buttonEl = document.querySelector("button")
let allBoxes = document.querySelectorAll(".box");
const box1 = document.querySelector(".box2")
const box2 = document.querySelector(".box3")
const box3 = document.querySelector(".box4")
const box4 = document.querySelector(".box5")

allBoxes = Array.from(allBoxes);


const randomColorGenerator = () => {

    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);

    return `rgb(${red},${green},${blue})`;
}

const colorPlaterGenerator = (event) => {
    console.log(event);
    box1.style.backgroundColor = randomColorGenerator();
    box2.style.backgroundColor = randomColorGenerator();
    box3.style.backgroundColor = randomColorGenerator();
    box4.style.backgroundColor = randomColorGenerator();
}



buttonEl.addEventListener("click",colorPlaterGenerator);
