
// clone nodes
const ul = document.querySelector(".todo_list");
const newli = document.createElement("li");
newli.textContent = "new todo";
const li2 = newli.cloneNode(true);
ul.append(newli)
ul.prepend(li2)

// either it will get appended or prepended dono ek saath nahi hongi for it clone the nodes

// static list vs live list

// querySelectorAll hamein static list degi
// getElementsBySomething hamein live list degi

const nul = document.querySelector(".todo_list");
const listItems = nul.getElementsByTagName("li");

const secondlist = document.createElement("li");
secondlist.textContent = "enw";
nul.append(secondlist);
console.log(listItems);


// how to get the dimensions of elements

const sectinoTodo = document.querySelector("t")
