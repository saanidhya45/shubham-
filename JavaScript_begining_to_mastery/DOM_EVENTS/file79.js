
// const allButtons = document.querySelector(".container button");
// allButtons.forEach((button)=>{
//     button.addEventListener("click", (e)=>{
//         console.log(e.currentTarget.textContent);   
//     })
// })

//// application program interface 


// little practice with click events 

const firstBtn = document.querySelector(".btn1");
const body = document.body;
firstBtn.addEventListener("click",function(){
    firstBtn.style.backgroundColor = "blue";
})

let allButtons = document.querySelectorAll(".container button");
allButtons = Array.from(allButtons)
allButtons.forEach((button , i)=>{
    button.addEventListener("click",function(e){
        if(i == 0){
        button.style.backgroundColor = "blue"
        button.style.fontSize = "2rem"
        button.parentNode.parentNode.style.backgroundColor = "black"
        }
       else if(button.textContent == "Button 3"){
        button.style.backgroundColor = "red"
        button.parentNode.parentNode.style.backgroundColor = "yellow"
       }
    })
})  

let btn1 = allButtons[0];
console.log(btn1.parentNode.parentNode);

