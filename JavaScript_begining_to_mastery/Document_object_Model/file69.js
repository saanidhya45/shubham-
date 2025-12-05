
/// loop
// getElementBytag bhi method use kar skte hain ek jaise saare tag ko acces karne k liye 

// let navItems = document.getElementsByClassName("nav_items");
// console.log(navItems); // its like array like objects 
// if they are array like objects then i can access them also using loop as well 

// hn one more thing that you cant use foreach method with the HtmlCollections

// so i can you simple for loop
// for of loop
// foreach method of array one of the good ways to access elements array by just simple method 

// let use one by one 
// there is one task i want to change the background color of all the anchor tag which i have stored them nav_items

// let n = navItems.length;
// for(let i=0; i<n; i++){
//     let navItem = navItems[i];
//     navItem.style.backgroundColor = "#555f"
//     navItem.style.color = "blue"
// }

// now let try to use for of loop 
// for(let navItem of navItems){
//     navItem.style.backgroundColor = "beige"
//     navItem.style.color = "blue"
// }

// if you are not able to use the foreach method on htmlCollections right so you can do one thing in this 
// that you can convert this htmlCollections actual in array 

// navItems = Array.from(navItems);
// navItems.forEach((navitem)=>{
//     navitem.style.backgroundColor = "blue"
//     navitem.style.fontSize = "3rem"
// })


// console.log(Array.isArray(navItems))// now that htmlNodecolloection has been converted into a actual array

// -------------------*************-----------------------//

/// now lets talk about the nodeList 
// when i was using the querryselector then in return i was getting the nodelist

// now the goodthing about the nodeList is that you can use any method or any kind of loop with this


let navItems = document.querySelectorAll(".nav_items")
console.log(navItems);

/// for of loop
// simple for loop 
// for each loop 

navItems.forEach((navItem) => {
    navItem.style.backgroundColor = "blue"
})

console.log(Array.isArray(navItems))

navItems = Array.from(navItems);

console.log(Array.isArray(navItems))