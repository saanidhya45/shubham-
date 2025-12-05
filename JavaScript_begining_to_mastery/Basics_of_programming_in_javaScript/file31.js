// functions in javascript

// function declarations

// function singHappybirthday(){
//      console.log("happy birthday to you --");
// }

const singHappybirthday = () =>{
    console.log("happy birthday toyy");
}

// singHappybirthday();

const addTwoNumber = (a, b) => {
    return a + b;
}

const ans = addTwoNumber(12,21)
console.log(ans);

const checkEvenOrOdd =(number)=>{
    return number % 2 === 0;
}

console.log(checkEvenOrOdd(23));

const arr = [1,2,3,4,5,5,6,6];

const findThetarter = (arr,target) => {
     for(let i=0; i<arr.length; i++){
        if(arr[i] == target){
            return i;
        }
     }
     return -1;
}

const result = findThetarter(arr,5);
if(ans != -1){
    console.log(`target is presnet on the index ${result}`);
}
else{
    console.log(`target is not present`);
    
}