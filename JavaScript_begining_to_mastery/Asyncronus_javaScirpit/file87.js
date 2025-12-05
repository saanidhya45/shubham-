// understand callback

function getTwoNumbers(number1, number2,onSuccess,onError){
    if(typeof(number1) === "number" && typeof(number2) === "number"){
        onSuccess(number1,number2);
    }
    else{
        onError();   
    }
}

// function addTwonumbers(num1,num2){
//     console.log(num1 + num2);
// }

function onSuccess(num1,num2){
    console.log(num1 + num2);
}
function onError(){
    console.log("wrong data type, please pass numbers only ");
    
}

getTwoNumbers(44,2,onSuccess,onError)

// getTwoNumbers(44,4,(num1,num2)=>{
//     console.log(num1 + num2);
// },()=>{
//     console.log("wrong data type"); 
//     console.log("please pass numbers only ")
// })