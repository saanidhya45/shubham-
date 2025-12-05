// callbacks, // callback hell , pyramind of doom
// asynchronous programming

const heading1 = document.querySelector(".heading1");
const heading2 = document.querySelector(".heading2");
const heading3 = document.querySelector(".heading3");
const heading4 = document.querySelector(".heading4");
const heading5 = document.querySelector(".heading5");
const heading6 = document.querySelector(".heading6");
const heading7 = document.querySelector(".heading7");

// text       Delay   color

// one        1s      violet
// two        2s      purple
// three      2s      red
// four       1s      pink
// five       2s      green
// six        3s      blue
// seven      1s      brown

/// callback hell
// setTimeout(() => {
//   heading1.textContent = "one";
//   heading1.style.color = "violet";
//   setTimeout(() => {
//     heading2.textContent = "two";
//     heading2.style.color = "purple";
//     setTimeout(() => {
//       heading3.textContent = "three";
//       heading3.style.color = "red";
//       setTimeout(() => {
//         heading4.textContent = "four";
//         heading4.style.color = "pink";
//         setTimeout(() => {
//           heading5.textContent = "five";
//           heading5.style.color = "green";
//         }, 2000);
//       }, 1000);
//     }, 2000);
//   }, 2000);
// }, 1000);
// diffcult to maintain such types of codes 
// we will discuss more efficient ways the promises 


function changeText(element, text, color, time,onSuccessCallback,onFailureCallback){
    setTimeout(() => {
        if(element){
        element.textContent = text;
        element.style.color = color;
            if(onSuccessCallback){
                onSuccessCallback();
            }
        }else{
            if(onFailureCallback){
                onFailureCallback();
            }   
        }
    }, time);
}

changeText(heading1,"one","violet",1000,()=>{
    changeText(heading2,"two","green",2000,()=>{
      changeText(heading3,"three","red",2000,()=>{
        changeText(heading4,"four","pink",1000,()=>{
        
   },()=>{console.log("your element does not exist")})
  },()=>{console.log("your element does not exist")})  
 },()=>{console.log("your element does not exist")})    
},()=>{console.log("your element does not exist")})
// changeText(heading1,"one","violet",1000,()=>{
//     changeText(heading2,"two","purple",2000,()=>{
//         changeText(heading3,"three","red",2000,()=>{
//             changeText(heading4,"four","pink",1000,()=>{

//             })
//         })
//     })
// })