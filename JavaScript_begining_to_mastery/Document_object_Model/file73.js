
/// there is one of the good methods to add new elements to the page using dom

// document.createElement()
// append
// prepend
// remove


// const todoList = document.querySelector(".todo_list");
// console.log(todoList.innerHTML);

// todoList.innerHTML += "<li>New Todo</li>"
// todoList.innerHTML+= "<li>Teach student</li>"
// console.log(todoList.innerHTML);

// when you should use it, when you should not 

// there is performance issue in this when we use this method // we have better methods when we have to add new elements in out innerHtml 

// const newTodoItem = document.createElement("li");
// // const newTodoItemText = document.createTextNode("new Todo");
// newTodoItem.textContent = "new Todo"
// // newTodoItem.append(newTodoItemText)
// console.log(newTodoItem);

// const todoList = document.querySelector(".todo_list");
// todoList.append(newTodoItem)

// // prepend which adds the element in starting instead of last 

// // now remove method to remove a element 

// const todo1=  document.querySelector(".todo_list li");
// todo1.remove();
// console.log(todo1);

/// let suppose i want to insert an element before the ul 
// before and after 

const todolist = document.querySelector(".todo_list");
const todoItem = document.createElement("li");
todoItem.textContent = "Teach students";
todolist.before(todoItem)


