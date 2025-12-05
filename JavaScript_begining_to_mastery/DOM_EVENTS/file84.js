
const todoForm = document.querySelector(".form-todo")
const todoInput = document.querySelector(".form-todo input[type = 'text']")
const ul = document.querySelector(".todo-list");



todoForm.addEventListener("submit", (e)=>{
    e.preventDefault(); // page not refreshes again and again
    const newTodoText = todoInput.value;
    const newli = document.createElement("li");
    const newLiInnnerHtml = `
          <span class="text">${newTodoText}</span>
          <div class="todo-buttons">
            <button class="todo-btn done">Done</button>
            <button class="todo-btn remove">Remove</button>
          </div>
        `
    newli.innerHTML = newLiInnnerHtml;
    
    ul.append(newli)
    todoInput.value = ""
})
// as user click on event to uske andar ki value prapt kr saku
