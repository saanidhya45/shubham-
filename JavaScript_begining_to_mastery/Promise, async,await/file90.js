
// function returning promise

function ricepromise(){
    const bucket = ["coffee","chips","rice","vegetables","salt"]
    return new Promise((resolve,reject)=>{
    if(bucket.includes("vegetables") && bucket.includes("salt") && bucket.includes("rice")){
        resolve({value: "friedRice"})
    }
    else{
        reject("coudnt do it")
    }
    })
}

ricepromise().then((MyfriedRice)=>{
    console.log("lets eat",MyfriedRice);
    
}).catch((error)=>{
        console.log(error);
        
})

function myPromise(){
    return new Promise((resolve,reject)=>{
        const value = true;
        setTimeout(() => {
            if(value){
                resolve();
            }
            else{
                reject();
            }
        },2000);
    })
}

myPromise().then(()=>{
    console.log("resolved");
}).catch(()=>{
    console.log("rejected")
})