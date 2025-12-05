
// there is one problem in linking the js file at the end of the html line

// let discussis

// its definately gonna load and execute as well 
/* <script src="file63.js" async></script> */// as soon as browser sees the async ,

// Got it 👍 Let’s break this down in a super simple way:

// The defer attribute is used inside a <script> tag.

// It tells the browser:
// 👉 "Don’t run this script immediately. First, finish reading the whole HTML page, then run me."

/// DOM -->> Document objecct model
// 1. DOM = Document Object Model

// It’s like a map or blueprint of your webpage that the browser creates after reading the HTML.

// The browser takes your HTML code and turns it into a tree-like structure (nodes)
// So basically:
// 👉 document = the "door" through which JavaScript can enter the DOM and grab/change anything.

// Because with JavaScript, you can interact with it:

// ChatGPT said:

// Nice question 👌

// In the DOM, document is the entry point (the root object) that represents your whole webpage.

// Think of it like this:

// DOM = a tree of all the elements.

// document = the tree’s root (the top node) that gives you access to everything inside.

// Example
// <!DOCTYPE html>
// <html>
//   <body>
//     <h1>Hello</h1>
//     <p>Paragraph</p>
//   </body>
// </html>

// When browser makes the DOM, the very top is document.

// document
//  └── html
//       └── body
//            ├── h1 → "Hello"
//            └── p  → "Paragraph"

// overView
// how tp use
// dep 
// study
// console.dir(window.document)
// document --> browser jo hain vo meri html file ko dekhega and dekhne ke baad we ek object banayeaga han wahi jisme key value pairs hote hain and usi object ko hum document kehte hain and browser ke pass hota hain window object which we have already discussed browser kya karega window object k ander add kardega iss document ko 

// console.log(window.document);
 

/// select element by using its unique Id 

const mainHeading = document.getElementById("main_heading");
console.log(mainHeading); 

// actual m yeh jo mainHeading hena yeh heading nahi h yeh object hi return kar raha h vo to bs ek acchi representation h html element ko show karne ki, agar me iska type of check karunga to its gonna give me html element in return 




