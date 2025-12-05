
//  Think of reference types like two people sharing the same Google Doc.
// If one person edits it, the other one also sees the change.
let num1 = 6;
let num2 = num1;

console.log("value of num1 is", num1);
console.log("value of num1 is", num2);

num1++;
console.log("after incrementing num1");
// num2 is 6 
console.log(num1);
console.log(num2);

// in primitive types m jb m num1 m change kar raha tha to num2 me kuch change nahi ho raha tha 
// reference type

// array 
let array1 = ["item1", "item2"];
let array2 = array1;

console.log("array1", array1);
console.log("array2", array2);

array1.push("item3");

console.log("after pushing element to array 1");
// but when i changed or pushed somthing on the array1 then it changed in also array2 as well
// why ????????????????  
console.log(array1);
console.log(array2);


/// how primitives and the reference both stored in a memory

// primitives == we have an memory stack 
// reference type == we have memory called heap 

 // yeh jo pehle array1 mene create kara tha yeh stack m jake store nahi hoga it will get stored in a heap memory (and it will definately gonna have some address) and the stack will have the pointer which will be storing the address of that array 

 // and then we created an array2 which we marked equal to the array1 so hua yeh ki in stack one more pointer created for the array2 which is storing the same address, which the array1 has 

 // array to ek hi bs pointers bd gaye which storing the same address 
 



