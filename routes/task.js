const express = require('express');
const router = express.Router();

// Stockage en mémoire
let tasks = [];
let nextId = 1;

// GET /tasks
router.get('/', (req, res) => {
  res.json(tasks);
});

// POST /tasks
router.post('/', (req, res) => {
  const { title } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Le titre de la tâche est requis.' });
  }

  const newTask = { id: nextId++, title: title.trim() };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

module.exports = router;
