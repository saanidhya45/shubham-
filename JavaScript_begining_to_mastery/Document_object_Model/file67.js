
// get and set attributes

const link = document.querySelector("a"); 
// it will select as soon as it finds its first anchor tag it will return that 
// console.log(link);

/// getAttributes by this method m kisi bhi element k attribute ki value accest kar skta hun

console.log(link.getAttribute("href")); // returning me its value 
/// this giving me #home and i want only #home but without changing it setAttribue
console.log(link.getAttribute("href").slice(1));

link.setAttribute("href","https://google.com");
// by setAttribute i can set the value of the particula attribute as well 

console.log(link.getAttribute("href"))