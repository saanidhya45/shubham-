
/// functions inside function


const app = () =>{
    const myFunc = () =>{
       console.log("hello from my func");
        
    }
    const addtwonumber = (num1,num2) => {
        return num1 + num2;
    }
    const mul = (num1,num2,num3) => num1 * num2 * num3;
    console.log("inside app");
    myFunc();
    console.log(addtwonumber(3,3));
    console.log(mul(34,34,3));
}

app();