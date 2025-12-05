
const mathsEl = document.querySelector(".maths")
const englishEl = document.querySelector(".english")
const hindiEl = document.querySelector(".hindi")
const scienceEl = document.querySelector(".science")
const calculateButton = document.querySelector("button")
const inputDisplay = document.querySelector("p");
const gradeInput = document.querySelector(".grade_para");

const generatePercantage = (num) =>{
    num = eval(num);
    const percentage = (num)/4;
    if(num <= 400){
        return {
            text : `You got ${num} marks in your examination out of 400 and you got ${percentage}%`,
            percentage : percentage
        }
    }
    return{
        text : `enter valid Marks`,
        percentage : null
    }
}

 const tocheckGrades = (percentage) => {
  if (percentage > 100 || percentage < 0) {
    return "Please enter a valid percentage between 0 and 100."
  }
  if (percentage > 90) return "Congratulations! You got A++"
  if (percentage > 80) return "Congratulations! You got A+"
  if (percentage > 70) return "Congratulations! You got A"
  if (percentage > 60) return "Congratulations! You got B"
  if (percentage > 50) return "Congratulations! You got C"
  return "Bad luck! You failed in your examination with D grade"
}



const genratetotal = () =>{
  let TotalValues = 0;
    // if(Number(mathsEl.value) <= 100){
    //     TotalValues +=  Number(mathsEl.value)
    // }else{
    //     inputDisplay.innerText = `enter a valid marks marks should not be greater than 100`
    //     return;
    // }
    // if(Number(englishEl.value) <= 100){
    //     TotalValues += Number(englishEl.value)
    // }else{
    //     inputDisplay.innerText = `enter a valid marks marks should not be greater than 100`
    //     return;
    // }
    // if(Number(scienceEl.value) <= 100){
    //     TotalValues += Number(scienceEl.value)
    // }else{
    //     inputDisplay.innerText = `enter a valid marks marks should not be greater than 100`
    //     return;
    // }
    // if(Number(hindiEl.value) <= 100){
    //     TotalValues += Number(hindiEl.value);
    // }else{
    //     inputDisplay.innerText = `enter a valid marks marks should not be greater than 100`
    //     return;
    // }
    const Marks = [Number(mathsEl.value),Number(englishEl.value), Number(scienceEl.value),Number(hindiEl.value)];
    for(let mark of Marks){
        if(mark > 100){
            inputDisplay.innerHTML = `enter valid marks`
            return;
        }
        TotalValues += mark
    }
    // input fiels se jo bhi value aa rahi hain actually vo string format main aa rahi hain thats why +=  string m add hoti jaa rahi thi
    // to to covert all that string valuse we just used an "+" operator 
    const result = generatePercantage(TotalValues);
    inputDisplay.innerText = result.text;
    if(result.percentage !== null){
        gradeInput.innerText = tocheckGrades(result.percentage);
    }
    else{
        gradeInput.innerText = "";
    }
    
   
}

calculateButton.addEventListener("click",genratetotal)