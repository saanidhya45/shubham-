
// event Objest

// const firstBtn = document.querySelector(".btn1");
// firstBtn.addEventListener("click",function(e){
//     console.log(e);
// })

// jese hi browser ko pata chalega ki btn click ho gaya hain
// to browser kya karta hain call back function to dega sath me jo event perform hua hain uski bhi information dega 

// jab bhi main kisi bhi element pe addeventlitsner add hoga
// js engine ---- line by line execute karta hain

// browser ---- js Engine + extra features
// browse --- js Engine + webApi

// jab browser ko pata chala ki user ne event perform kia 
// jo hum litsen kar rahe hai
// browser ------- 2
// 1.)) callBack function hai vo js Engine ko dega -----
// 2.)) callBack function ke sath browser jo event hua hain uski informatinon bhi dega 

// function hello(a){
//     console.log(a);
    
// }

// hello({firstname: "sanidhya",age : "3"});

const allButtons = document.querySelectorAll(".container button");

for(let button of allButtons){
    button.addEventListener("click",function(e){
        console.log(e.currentTarget);     
    })
}