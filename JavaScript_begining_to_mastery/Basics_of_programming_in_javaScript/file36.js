
// default parameters

// const addtwo = (a,b) =>{
//     if(typeof b == "undefined") b = 1;
//     return a + b;
// }

// const ans = addtwo(4);
// console.log(ans);

const addtwo = (a,b=0) =>{
        return a+b;
}

// const ans = addtwo(3);
// console.log(ans);

/// rest parameters ------------

const myfunction = (a,b,c,...d) => {
    console.log(`a is ${a}`);
    console.log(`b is ${b}`);
    console.log(`c is ${c}`);
    console.log(`d is ${d}`);
} 

myfunction(1,2,3,4,5,6,7,8,9);

// a m to 1 chala jayega b me to 2 chala jayega c me to 3 chalajayega and me chahata hun ki jo d m jo rest of the values bachi uska array banke chale jaye

 const additionall = (...num) =>{
    let total = 0;
    for(let i of num){
        total += i;
    }
    return total;
 }

 const ans = additionall(1,2,3,4,5,5,6,6,10)
 console.log(ans);
 