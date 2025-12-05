
/// Promise 
// ek esi value hain jo hame abhi nahi pata but baad main pata chalegi 

// const bucket = ["coffee","chips","rice","vegetables","salt"]

// example 
// let suppose i made a promise to you that i will make a fried rice for you and as of now i just promised to you that i will make so current status is pending of fulfilling of the promise now i went to the kitchen and i check all the ingredients required to make the fried rice and all the ingredients were available to make a fried rice now fried rice can be made now the current status will be changed from pending to fullfilled and the valued comes out of the promise is friedRice


// now the same example but senerio changed that i promised you to that i will make fried rice for you and then i went to the kitchen and looked there is no salt available so i wont be able to fullfil the promise so now the current status will br rejected and the value m kuch bhi msg likha aa jayega anything that i could not complete the promise

// this is overview of promise very high level example 

//  now try to implement that same examplem 

const bucket = ["coffee","chips","rice","vegetables","salt"]

const friedRicePromise = new Promise((resolve,reject)=>{
if(bucket.includes("vegetables") && bucket.includes("salt") && bucket.includes("rice")){
    resolve({value: "friedRice"})
}
else{
    reject("coudnt do it")
}
})

// how to consume
// friedRicePromise.then((myrice)=>{
//     console.log("promise done",myrice)
// },(onError)=>{
//     console.log("on error", onError);
// })
// jab aapka promise resolve hoga tab aapka .then vala chalega and jab aapka promise reject hoga tab aapka .catch wala chalega 
friedRicePromise.then((myrice)=>{
    console.log("promise done",myrice)
}).catch((error)=>{
    console.log("promise broken",error)
})

// this entire task is also asynchronusly

// lets underStand
for(let i=0; i<=100; i++){
    console.log(Math.random(),i); 
}

/// actual m humara browser consume karega promise ko
// prmises are added into the MicroTask queue

/// agar aapki do cheeze hain callback queue m bhi kuch hain and microTask queue m bhi kuch hain to dono main se apki microTaks queue m jo stuff h vo pehle run hoga uski prioriy jyada hogi 
