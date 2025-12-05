
/// promise.resolve
// promise chaining

// promise.resovle jo hain vo ek value lega and return m ek promise dega jo resolve hoga

// const myPromise = Promise.resolve(5);
// myPromise.then((value)=>{
//     console.log(value);
// })
// Promise.resolve(5).then((value)=>{
//     console.log(value);
// })

// jo then() method always returns a promise 
// why by which we can create chaining of promise 

function myPromise(){
    return new Promise((resolve,reject) =>{
        resolve("foo");
    })
}

myPromise().then((value)=>{
    console.log(value);
    value += "bar";
    return value; /// internally yeh ek resolve promise return ho rahain hain like promise.resolve(value
}).then((value)=>{
   console.log(value);
   value += "baaz"
   return value;
}).then((value) =>{
    console.log(value);
})