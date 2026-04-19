const getTodosButton = document.querySelector('.button-container > button');
const status = document.querySelector('.status');
const modalWindow = document.querySelector('.modal-window');
const addTodoBtn = document.querySelector('.button-container-add > button');
const form = document.querySelector('form');
const todosContainer = document.querySelector('.todos-container')

const BASE_URL = "http://localhost:8080/";

let arrTodos = [];

getTodosButton.addEventListener('click', async () => {
    status.style.display = 'block';
    status.textContent = "Status: Loading...";

    await getTodos();
})

async function getTodos() {
    try {
        const response = await fetch(`${BASE_URL}todos`);

        const data = await response.json();

        if (response.ok) {
            arrTodos = [];

            arrTodos = data;

            renderTodos();

            status.textContent = "Status: Succefully";

            document.querySelector('.button-container-add').style.display = 'block';
        } else {
            status.textContent = "Status: Error!";
            throw new Error("Error fetching todos.");
        }
    } catch (e) {
        console.error(e);
    }
}

async function addTodo(dataToSend) {
    try {
        const response = await fetch(`${BASE_URL}todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dataToSend)
        });

        const data = await response.json();

        if (response.status === 201) {
            renderOneTodo(data.todo)
        }
    } catch (e) {
        console.error(e);
    }
}

async function deleteTodo(id) {
    try {
        const response = await fetch(`${BASE_URL}todos/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            for (let i = 0; i < arrTodos.length; i++) {
                if (arrTodos[i].id === id) {
                    arrTodos.splice(i, 1);

                    renderTodos();
                    return;
                }
            }
        } else {
            throw new Error("Error deleting todo.");
        }
    } catch (e) {
        console.error(e);
    }
}

async function changeToDoComplete(id, completed) {
    try {
        const response = await fetch(`${BASE_URL}todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                completed: completed,
            })
        });

        if (response.ok) {
            for (let i = 0; i < arrTodos.length; i++) {
                if (arrTodos[i].id === id) {
                    arrTodos[i].completed = status;
                }
            }
        } else {
            throw new Error("Error changing todo.");
        }
    } catch (e) {
        console.error(e);
    }
}

function renderTodos() {
    todosContainer.innerHTML = '';

    arrTodos.forEach((item) => {
        renderOneTodo(item);
    })
}

function renderOneTodo(item) {
    const todo = document.createElement("div");
    todo.classList.add("todo");
    todo.dataset.id = item.id;
    todosContainer.appendChild(todo)

    const title = document.createElement("div");
    title.classList.add("title");
    title.textContent = item.title;
    todo.appendChild(title);

    const eventsContainer = document.createElement('div')
    eventsContainer.classList.add('events-container');
    todo.appendChild(eventsContainer);

    const divCompleted = document.createElement("div");
    divCompleted.classList.add("completed");
    eventsContainer.appendChild(divCompleted);

    const label = document.createElement("label");
    label.for = 'completed';
    divCompleted.appendChild(label);

    const checkbox = document.createElement("input");
    checkbox.id = 'completed';
    checkbox.type = 'checkbox';
    checkbox.checked = item.completed;
    label.appendChild(checkbox);

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete");
    deleteButton.textContent = 'Delete';
    eventsContainer.appendChild(deleteButton);
}

todosContainer.addEventListener('click', async (e) => {
    const isCheckBox = e.target.id === 'completed';
    const id = e.target.closest('[data-id]');

    if (isCheckBox) {
        await changeToDoComplete(+id.dataset.id, e.target.checked);
        return;
    }

    if (!id) return;

    if (e.target.classList.contains('delete')) {
        await deleteTodo(+id.dataset.id);
    }
})

addTodoBtn.addEventListener('click', () => {
    modalWindow.style.display = 'flex';
})

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = new FormData(form);

    if (data.get('title') !== '') {
        const dataToPush = {
            title: data.get('title')
        }

        await addTodo(dataToPush)

        arrTodos.push(dataToPush);

        renderTodos();

        form.reset();
        modalWindow.style.display = 'none';
    }
})