const express = require('express');

const app = express();
app.use(express.json());

let tasks = [
{ id: 1, title: 'Git repository létrehozása', done: true },
{ id: 2, title: 'CI/CD pipeline tesztelése', done: false }
];
let nextId = 3;

app.get('/health', (req, res) => {
res.status(200).json({ status: 'ok', service: 'cicd-sandbox-demo' });
});

app.get('/tasks', (req, res) => {
res.status(200).json(tasks);
});

app.post('/tasks', (req, res) => {
const { title } = req.body || {};
if (!title || typeof title !== 'string' || !title.trim()) {
return res.status(400).json({ error: 'A "title" mező megadása kötelező.' });
}
const newTask = { id: nextId++, title: title.trim(), done: false };
tasks.push(newTask);
return res.status(201).json(newTask);
});

app.patch('/tasks/:id/toggle', (req, res) => {
const id = Number(req.params.id);
const task = tasks.find((t) => t.id === id);
if (!task) {
return res.status(404).json({ error: 'A feladat nem található.' });
}
task.done = !task.done;
return res.status(200).json(task);
});

function resetTasks() {
tasks = [
{ id: 1, title: 'Git repository létrehozása', done: true },
{ id: 2, title: 'CI/CD pipeline tesztelése', done: false }
];
nextId = 3;
}

module.exports = { app, resetTasks };