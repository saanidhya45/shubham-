// // now lets underStand the actual relationship between the browser and our html document that how the browsers see the html and how can we traverse the all the html element from doucment (root element) or kind or root node keh skte hain 


//  const rootnode = document.getRootNode();
//  const htmlElementNode = rootnode.childNodes[0];

// //  console.console.log(htmlElementNode.childNodes);
// //  NodeList(3) [head, text, body]
 
// const headElementNode = htmlElementNode.childNodes[0];
// const textNode = htmlElementNode.childNodes[1];
// const bodyElementNode = htmlElementNode.childNodes[2];

// console.log(headElementNode);
// console.log(textNode);
// console.log(bodyElementNode);

//  // now lets go to parents 

//  console.log(headElementNode.parentNode);

//  // now look at the sibling relation 

const h1 = document.querySelector("h1")
const body = h1.parentNode.parentNode;

body.style.backgroundColor = "#555"
body.style.color = "#efefef"