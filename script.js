'use strict';
let todoArray=[]
const getBtn = document.getElementById('add_btn');
const getInput = document.getElementById('todo_input');
const getList = document.getElementById('todo_list');
getBtn.addEventListener('click', function () {
  if (getInput.value) todoArray.push({ text: getInput.value, completed: false });
  addTask();
  getInput.value = '';
  getInput.focus();
})

function addTask() {
  let string=''
  for (let i = 0; i < todoArray.length; i++){
    const todo = todoArray[i];
    const completedClass = todo.completed ? 'class="completed"' : '';

    string += `<li data-index="${i}" ${completedClass}>
                 ${todo.text}
                 <button class="delete-btn">X</button>
               </li>`;
  }
  getList.innerHTML=string
}
getList.addEventListener('click', function (event) {
  const clickedElement = event.target;
  if (clickedElement.classList.contains('delete-btn')) {
    const li = clickedElement.parentElement;
    const index = li.dataset.index;
    todoArray.splice(index, 1);
    addTask();
  } else if (clickedElement.tagName === 'LI') {
    clickedElement.classList.toggle('completed');
  }
}
)