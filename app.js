let todoInput= document.getElementById('todo-value');
const toggleMode=document.getElementById('switch-mode');
let todosContainer=document.getElementById('todos-container')
let remainItem= document.querySelector('#remain')



let todos=JSON.parse(localStorage.getItem("todos"))||[];
function remianTask(){
    return todos.filter(todo=> !todo.isCompleted).length;

}
remainItem.textContent=remianTask();
function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(todos))
}

if(todos.length<1){
    todosContainer.innerHTML +=`
    <p class="empty-todo">There is no todo yet.</p>`
}

// Dark or Light Theme
const root= document.documentElement;
const currentTheme= localStorage.getItem('theme') || 'dark';
if(currentTheme){
    root.setAttribute('data-theme', currentTheme);
    toggleMode.src= currentTheme==='dark'? "./images/icon-sun.svg": "./images/icon-moon.svg";
}else{
    const prefersDark= window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');

    toggleMode.src=prefersDark?"./images/icon-sun.svg": "./images/icon-moon.svg";
}
toggleMode.addEventListener('click', () => {
  const currentTheme = root.getAttribute('data-theme');
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  root.setAttribute('data-theme', newTheme);
  localStorage.setItem("theme", newTheme);

  toggleMode.src = newTheme === "dark" ? "./images/icon-sun.svg" : "./images/icon-moon.svg";
});

todoInput.addEventListener('keydown', function(e){
    if(e.key==='Enter'){
        addTodo(e)
    }
})

function addTodo(e){
    e.preventDefault();
    const todoValue=todoInput.value.trim();
    if(todoValue === '') return ;
    todos.unshift({
        id:Date.now(),
        text:todoValue,
        isCompleted:false
    }
)
    remainItem.textContent=todos.length;
    renderTodos();
    saveTodos();
    todoInput.value=''
}
function renderTodos(list=todos){

      if (list.length === 0) {
    todosContainer.innerHTML = `<p class="empty-todo">There is no todo yet.</p>`;
    return;
  }

 todosContainer.innerHTML =''
    list.forEach(todo=>{
        todosContainer.innerHTML +=` <li draggable="true">
          <label class="custom-checkbox">
  <input type="checkbox" ${todo.isCompleted ? 'checked': ''} />
  <span class="checkmark"></span>
</label>
          <span class="todo-text ${todo.isCompleted ? 'completed':''}" >${todo.text}</span>
         <button class="remove-btn" data-id='${todo.id}'>
           <img src="./images/icon-cross.svg" alt="">
         </button> 
        </li>`

    })
}




todosContainer.addEventListener('click', function(e){
    // handle delete
    if(e.target.closest('.remove-btn')){
        const id= e.target.closest('.remove-btn').dataset.id;
        removeTodo(Number(id))
    }

    // complete toggle

    if(e.target.classList.contains('checkmark') || e.target.classList.contains('todo-text')){
        const todoElement= e.target.closest('li');
        const id= todoElement.querySelector('.remove-btn').dataset.id;
        completedTask(Number(id))
    }
})

function removeTodo(id){
    const index= todos.findIndex(todo=>todo.id===id)
    
    if(index !==-1){

        todos.splice(index, 1)
    }
    remainItem.textContent=todos.length;
    renderTodos();
    saveTodos();


}

function completedTask(id){
    const todo= todos.find(todo=>todo.id===id);
    if(todo){
        todo.isCompleted=!todo.isCompleted;
    }
    
    remainItem.textContent=remianTask();
   
    renderTodos();
    saveTodos();
}

// filter buttons 
document.querySelector('.footer').addEventListener('click', (e)=>{
    const allFilterButton= document.querySelectorAll('.desktop-filter button');
    if(e.target.tagName==='BUTTON'){
        allFilterButton.forEach(btn=>btn.classList.remove('active'))

        e.target.classList.add('active')
    }
    if(e.target.classList.contains('all-btn')){
        renderTodos(todos)
    }else if(e.target.classList.contains('active-btn')){
        let activeTodos=todos.filter(todo=> !todo.isCompleted)
        renderTodos(activeTodos)
    }else if(e.target.classList.contains('completed-btn')){
        let completedTodos= todos.filter(todo=> todo.isCompleted);
        if(completedTodos.length===0){
            todosContainer.innerHTML = `<p class="empty-todo">There is no task completed yet.</p>`;
    return;
        }
        renderTodos(completedTodos)
     
    }else if(e.target.classList.contains('clear-btn')){
       for(let i =todos.length -1; i >= 0; i--){
        if(todos[i].isCompleted){
            todos.splice(i,1)
        }
       }

        remainItem.textContent = todos.filter(todo => !todo.isCompleted).length;
    renderTodos(todos);
    }
})
renderTodos();
saveTodos();