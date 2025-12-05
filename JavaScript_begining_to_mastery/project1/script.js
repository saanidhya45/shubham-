

const btn = document.querySelector(".one");

btn.addEventListener("click",(e)=>{
    console.log(e.target.innerHTML);
})
// let input = document.getElementById("inputBox");
// let allButtons = document.querySelectorAll("button")
// allButtons = Array.from(allButtons)
// let string = "";
// allButtons.forEach((button)=>{
//     button.addEventListener("click",(e)=>{
//         if(e.target.innerHTML == '='){
//             string = eval(string) // jo kuch bhi string m hoga vo calculate karke string m store ho jayeha
//             input.value = string;
//         }
//         else if(e.target.innerHTML == 'AC'){
//              string = "";
//              input.value = string;
//         }
//         else if(e.target.innerHTML == 'DEL'){
//             string = string.substring(0,string.length-1);
//             input.value = string
//         }
//         else{
//             string += e.target.innerHTML;
//             input.value = string
//         }
//     })  
// })

