
// add click event on multiple elements 

let allButtons = document.querySelectorAll(".container button")
console.log(allButtons);

allButtons = Array.from(allButtons);

// allButtons.forEach((btn) => {
//     btn.textContent = "changed"
//     btn.style.fontSize = "2rem"
// })
 
// now we have to apply all the buttons eventLitsner
// for(let button of allButtons){
//     button.addEventListener("click", function(){
//         console.log(this.textContent);
//     })
// }

allButtons.forEach(function(btn){
    btn.addEventListener("click",function(){
        console.log(this.textContent); 
    })
})
