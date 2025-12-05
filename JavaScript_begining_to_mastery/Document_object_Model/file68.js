
// get Multiple elements using getElements by class Name
// get Multiple elements using querySelector 

// const navItems = document.getElementsByClassName("nav_items");
// console.log(navItems);

// in return it giving me something 
﻿
// file68.js:6 
// HTMLCollection(3) [li.nav_items, li.nav_items, li.nav_items]
// they all are array like objects and if they are array like objects then i can easily access them using index as well but array k methods use nahi karPaunga


// to check navItems is array is not
// console.log(Array.isArray(navItems));


// get Multiple elements using querySelector

const navItems = document.querySelectorAll("nav_items");
console.log(navItems);

// note to important jb mene navItems get kiye using querySelectorAll method use karke to ab vo return m mujhe Htmlcollections  nahi de raha hain return m mujhe ab vo Nodelist de raha hain  NodeList [] --> they are also array like object use can use index concept to access that Nodelist

