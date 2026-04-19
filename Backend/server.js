import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const todos = [
    {
        "userId": 1,
        "id": 1,
        "title": "delectus aut autem",
        "completed": false
    },
    {
        "userId": 1,
        "id": 2,
        "title": "quis ut nam facilis et officia qui",
        "completed": false
    },
    {
        "userId": 1,
        "id": 3,
        "title": "fugiat veniam minus",
        "completed": false
    },
    {
        "userId": 1,
        "id": 4,
        "title": "et porro tempora",
        "completed": true
    },
    {
        "userId": 1,
        "id": 5,
        "title": "laboriosam mollitia et enim quasi adipisci quia provident illum",
        "completed": false
    },
    {
        "userId": 1,
        "id": 6,
        "title": "qui ullam ratione quibusdam voluptatem quia omnis",
        "completed": false
    },
    {
        "userId": 1,
        "id": 7,
        "title": "illo expedita consequatur quia in",
        "completed": false
    },
    {
        "userId": 1,
        "id": 8,
        "title": "quo adipisci enim quam ut ab",
        "completed": true
    },
    {
        "userId": 1,
        "id": 9,
        "title": "molestiae perspiciatis ipsa",
        "completed": false
    },
    {
        "userId": 1,
        "id": 10,
        "title": "illo est ratione doloremque quia maiores aut",
        "completed": true
    }
]

app.get('/todos', (request, response) => {
    response.json(todos)
})

app.post('/todos', (request, response) => {
    const lastId = todos.length

    let userId;

    if (todos.length < 1) {
        userId = 1;
    } else {
        userId = todos[0].userId
    }

    const todo = {
        userId: userId,
        id: lastId + 1,
        title: request.body.title,
        completed: false
    }

    todos.push(todo)

    response.status(201).json({
        message: "Created todo successfully",
        todo: todo
    })
})

app.delete('/todos/:id', (request, response) => {
    const id = +request.params.id

    for (let i = 0; i < todos.length; i++) {
        if (todos[i].id === id) {
            todos.splice(i, 1);
        }
    }

    response.status(200).json({
        success: true,
    })
})

app.put('/todos/:id', (request, response) => {
    const id = +request.params.id
    const body = request.body

    for (let i = 0; i < todos.length; i++) {
        if (todos[i].id === id) {
            todos[i].completed = body.completed
        }
    }

    response.status(200).json({
        success: true,
    })
})

app.listen(8080)