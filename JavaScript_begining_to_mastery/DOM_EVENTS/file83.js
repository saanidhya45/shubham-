
// event capturing or event delegation 
const child = document.querySelector(".child");
const parent = document.querySelector(".parent");
const grandParent = document.querySelector(".grandparent");

// main jese hi child par clik kar raha hun to parent pr bhi click ho raha hain esa kyu ho raha hain esa isliye ho raha hain ki jese hi main child pr clikc kiya to browser check karta hain ki kya child ka koi parent hain agar hain to uspe bhi same even use kiya hua hain agar hain to is vajaah se child pr clike karne par parent pr bhi click ho raha hain

// const body = document.body;
// // capturing events 

// child.addEventListener("click",()=>{
//     console.log("capture on child");
// },true)

// parent.addEventListener("click",()=>{
//     console.log("capture on parent");
    
// },true)

// grandParent.addEventListener("click", () =>{
//     console.log("capture on grandparent");
    
// },true)

// body.addEventListener("click",()=>{
//     console.log("capture on body"); 
// },true)


// // non capturing events 

// child.addEventListener("click",()=>{
//     console.log("you clicked on child");
// })

// parent.addEventListener("click",()=>{
//     console.log("you clicke on parent");
    
// })

// grandParent.addEventListener("click", () =>{
//     console.log("clickked on grandparent");
    
// })

// body.addEventListener("click",()=>{
//     console.log("you cliked on body");
    
// })

// event delegation 
/// i will only add eventlistner to the grandparent 

// grandParent.addEventListener("click",()=>{
//     console.log("you cliked something");
// })

// maane eventlitsner to grandparent p lagaya hain but click jb main iske child p click kar raha hun to bhi event trigger ho raha hain how 
 
grandParent.addEventListener("click", (e) => {
    console.log(e.target.textContent);
    
})
/// kese mmain event delegation ki help se sirf grandparent p eventlitsner use kark uske child ko access kar paa raha hun 