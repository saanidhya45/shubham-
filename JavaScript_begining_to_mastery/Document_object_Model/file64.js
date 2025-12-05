
/// select element using query selector  it works for class id and aall 

// const mainHeading = document.querySelector("#main_heading");
// console.log(mainHeading);

// const mainHeading = document.querySelector(".task")
// console.log(mainHeading);



// const navItems = document.querySelector(".nav_items");
// console.log(navItems);

const navItems = document.querySelectorAll(".nav_items");
console.log(navItems);

// its is returning only one nav item out of the three navItems and if want to get all of them then i can use querySelectorall method that will give me all of them in single pass and they will return me in the form of [nodeLlist] => it is one of the type of array 
