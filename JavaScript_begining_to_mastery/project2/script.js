
let inputSlider = document.getElementById("slider");
let sliderValue = document.getElementById("slidervalue")

let passBox = document.getElementById("input_display")
let lowerCase = document.getElementById("lowercase")
let upperCase = document.getElementById("uppercase")
let Numbers = document.getElementById("Numbers");
let symbols = document.getElementById("Symbols")
let generateButton = document.querySelector(".first_button")

sliderValue.textContent = inputSlider.value
var temp =  sliderValue.textContent;

inputSlider.addEventListener('input',()=>{
    sliderValue.textContent = inputSlider.value
})


generateButton.addEventListener('click', ()=>{
    passBox.value = generatePassword();
})

let upperchar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; // (0 - 25)
let lowerchar = "abcdefghijklmnopqrstuvwzyz"; // (26-51)
let allNumbers = "0123456789" // (52 - 61)
let allSymbols = "~!@#$%^&*()"; // (62 - 72)

// function to generate Password 

function generatePassword(){
    
    let generatedPassword = "";
    let allchars = "";

     let counter = 0;
    allchars += lowerCase.checked ? lowerchar : "";

    if(lowerCase.checked){
         generatedPassword += lowerchar.charAt(Math.floor(Math.random()* upperchar.length));
         counter++;
    }
    allchars += upperCase.checked ? upperchar : "";
    if(upperCase.checked){
        generatedPassword += upperchar.charAt(Math.floor(Math.random()* upperchar.length));
        counter++;
    }
    allchars += Numbers.checked ? allNumbers : "";
    if(Numbers.checked){
       generatedPassword += allNumbers.charAt(Math.floor(Math.random()* allNumbers.length));
        counter++;
    }
    allchars += symbols.checked ? allSymbols : "";
       if(symbols.checked){
            generatedPassword += allSymbols.charAt(Math.floor(Math.random()* allSymbols.length));
            counter++;
       }
        if(allchars == "" || allchars.length == 0){
        return generatedPassword
      }

    for(let i=0; i<inputSlider.value - counter; i++){
        generatedPassword += allchars.charAt(Math.floor(Math.random() * allchars.length))
    }
     return generatedPassword
}