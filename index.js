//variables
const toDoSection = document.querySelector('.todo-input');
const toDoList = document.querySelector('.todo-list');
const input = document.querySelector('.todo-input-field');
const buttonAdd = document.querySelector('.todo-input-btn');
const errorMessage = document.querySelector('.error');
const tasks = [];

//logical
function createTaskObject(value) {
  return {
    taskValue: value,
    isChecked: false,
    id: Date.now(),
  };
}
function changeStatusCheckbox(checkbox, task) {
  checkbox.classList.toggle('checked');
  const toChangeChecked = tasks.find((item) => item.id == task.dataset.id);
  toChangeChecked.isChecked = !toChangeChecked.isChecked;
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
//Изменения содержания задачи через изменнени тега div to input и input to div

function changeTaskToInput(task, taskTextDiv, taskValue) {
  const input = document.createElement('input');
  input.classList.add('input-task-item');
  input.value = taskValue;

  task.insertBefore(input, taskTextDiv);
  input.focus();

  taskTextDiv.remove();
  const taskIndex = tasks.findIndex((item) => item.id == task.dataset.id);
  input.addEventListener('blur', () => changeInputToTask(task, input, taskIndex));
}
function changeInputToTask(task, input, taskIndex) {
  const inputValue = input.value;
  const taskTextDiv = document.createElement('div');
  taskTextDiv.classList.add('todo-text');

  if (validationTasks(inputValue, taskIndex)) {
    taskTextDiv.textContent = inputValue;
    tasks[taskIndex].taskValue = inputValue;
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } else {
    taskTextDiv.textContent = tasks[taskIndex].taskValue;
  }
  task.insertBefore(taskTextDiv, input);
  input.remove();

  taskTextDiv.addEventListener('dblclick', () =>
    changeTaskToInput(task, taskTextDiv, tasks[taskIndex].taskValue),
  );
}

//проверка содержиого input и отображение ошибок
function validationTasks(inputValue, excludeIndex) {
  if (excludeIndex != null) {
    if (
      tasks
        .filter((task, index) => index != excludeIndex)
        .some((task) => task.taskValue.trim().toLowerCase() == inputValue.trim().toLowerCase())
    ) {
      showErrorMassage('exsist');
    } else if (inputValue.trim() == '') {
      showErrorMassage('null');
    } else return true;
  } else {
    if (inputValue.trim() == '') {
      showErrorMassage('null');
    } else if (
      tasks.some((task) => task.taskValue.trim().toLowerCase() == inputValue.trim().toLowerCase())
    ) {
      showErrorMassage('exsist');
    } else return true;
  }
}
function showErrorMassage(errorValue) {
  errorMessage.classList.add('show');
  switch (errorValue) {
    case 'null':
      errorMessage.textContent = 'This field cannot be empty.';
      break;
    case 'exsist':
      errorMessage.textContent = 'This task already exists.';
      break;
  }
  setTimeout(hideErrorMassage, 2000);
}
function hideErrorMassage() {
  errorMessage.classList.remove('show');
}

//удаление задачи
function removeTask(task) {
  const indexToRemove = tasks.findIndex((item) => item.id == task.dataset.id);
  console.log(task);
  task.remove();
  tasks.splice(indexToRemove, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

//отображение задачи в html
function createTaskForHtml({ taskValue, isChecked, id }) {
  const task = document.createElement('div');
  const checkbox = document.createElement('span');
  const taskTextDiv = document.createElement('div');
  const btnRemove = document.createElement('button');

  task.classList.add('todo-item');
  checkbox.classList.add('checkbox');
  taskTextDiv.classList.add('todo-text');
  btnRemove.classList.add('todo-btn');

  task.dataset.id = id;
  checkbox.checked = isChecked;
  checkbox.checked && checkbox.classList.add('checked');
  btnRemove.textContent = 'X';
  taskTextDiv.textContent = taskValue;
  task.append(checkbox, taskTextDiv, btnRemove);

  toDoList.appendChild(task);
  checkbox.addEventListener('click', () => changeStatusCheckbox(checkbox, task));
  btnRemove.addEventListener('click', () => removeTask(task));
  taskTextDiv.addEventListener('dblclick', () => changeTaskToInput(task, taskTextDiv, taskValue));
}
//добавление новой задачи

function addNewTask() {
  const inputValue = input.value;
  if (validationTasks(inputValue)) {
    hideErrorMassage();
    const newTask = createTaskObject(inputValue);
    tasks.push(newTask);
    createTaskForHtml(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
  input.value = '';
}

//events
buttonAdd.addEventListener('click', addNewTask);
input.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') addNewTask();
});

//start
(function () {
  const arrayTasks = JSON.parse(localStorage.getItem('tasks'));
  if (arrayTasks) {
    arrayTasks.forEach((task) => createTaskForHtml(task));
  }
})();
