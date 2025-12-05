
const inputDisplay = document.querySelector("h2");
const button = document.querySelector(".button");
const answerEl = document.getElementById("answer");
const scoreDisplay = document.querySelector("h1");
const formdataEl = document.getElementById("form_style");

let correctValue;
const operator = "+-*/"
const randomQuestionGenerator = () => {
    const num1 = Math.floor(Math.random() * 101)
    const num2 = Math.floor(Math.random() * 101)
    const operator_sign = operator.charAt(Math.floor(Math.random() * operator.length));
    
        switch (operator_sign) {
        case "+":
            correctValue = num1 + num2;
            return `What is ${num1} plus ${num2}?`;

        case "-":
            correctValue = num1 - num2;
            return `What is ${num1} minus ${num2}?`;

        case "*":
            correctValue = num1 * num2;
            return `What is ${num1} multiplied by ${num2}?`;

        case "/":
            correctValue = (num1 / num2) >= 1 ? Math.ceil(num1 / num2) : 1;
            return `What is ${num1} divided by ${num2}?`;

        default:
            return "Invalid operator!";
        }
}

 let score = 0
inputDisplay.innerText = randomQuestionGenerator();

const updateScore = (answer,userInput) =>{
   return userInput == answer ? ++score : --score;
}

const generatequiz = (event) =>{

    event.preventDefault();
    const data =  new FormData(formdataEl);
    
    const output = {}

    data.forEach((value,key)=>{
        output[key] = +value;
    })

    const userInput = output.answer;
    console.log("userInput",userInput, "correctanwer", correctValue);
    
    const updatedscore = updateScore(correctValue,userInput)
    console.log(updatedscore);
    
    answerEl.value = ""
    scoreDisplay.innerText = updatedscore;
    inputDisplay.innerText = randomQuestionGenerator();
}


// button.addEventListener("click",generatequiz);

