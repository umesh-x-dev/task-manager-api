const express = require("express");

const app = express();

app.use(express.json());

let tasks = [
    { id: 1, title: "Learn Docker", completed: false },
    { id: 2, title: "Learn GitHub Actions", completed: false }
];

let nextId = 3;

app.get("/", (req, res) => {
    res.send("Task Manager API is running!");
});

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

app.get("/tasks", (req, res) => {
    res.json(tasks);
});

app.post("/tasks", (req, res) => {
    if (!req.body || !req.body.title) {
        return res.status(400).json({ message: "Title is required" });
    }

    const newTask = {
        id: nextId++,
        title: req.body.title,
        completed: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.put("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    task.title = req.body.title ?? task.title;
    task.completed = req.body.completed ?? task.completed;

    res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const taskExists = tasks.some(task => task.id === id);

    if (!taskExists) {
        return res.status(404).json({ message: "Task not found" });
    }

    tasks = tasks.filter(task => task.id !== id);
    res.json({ message: "Task deleted successfully" });
});

module.exports = app;