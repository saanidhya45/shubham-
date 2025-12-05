// this keyWord

const btn = document.querySelector(".btn1");
console.log(btn);

btn.addEventListener("click", function(){
    console.log("used arrow function !!")
    console.log("value of this");
    console.log(this)
}) // arrow function ka this ek level up hota hain 
