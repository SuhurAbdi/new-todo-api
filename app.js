require("dotenv").config();

const express = require("express");
const cors = require("cors");
const app = express();

//body parsing middleware
app.use(express.json());
app.use(cors("*"));
let todos = [
  { id: 1, task: "Learning week4", completed: false },
  { id: 2, task: "Start learning backend", completed: true },
  { id: 3, task: "Learning backend development", completed: false },
];

//Create Get All

app.get("/todos", (req, res) => {
  res.status(200).json(todos);
});

//Create New Post
app.post("/todos", (req, res) => {
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({ error: "Task is required" });
  }
  const newTodo = { id: todos.length + 1, task, completed: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// ACTIVE TODOS
app.get("/todos/active", (req, res) => {
  const activeTodos = todos.filter((t) => !t.completed);
  res.json(activeTodos);
});

//Read one get
app.get("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.json(todo);
});

//Update
app.patch("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  Object.assign(todo, req.body);
  res.status(200).json(todo);
});

//Delete
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter((t) => t.id !== id);
  if (todos.length === initialLength)
    return res.status(404).json({ error: "Not Found" });
  res.status(204).send(); //Silent success
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: "Server error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT} `);
});
