const express = require('express');
const db = require('../models/task');
const auth = require('../middleware/auth');
const router = express.Router();

// Obtener tareas del usuario
router.get('/', auth, (req, res) => {
  db.all('SELECT * FROM tasks WHERE user_id = ?', [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Error al obtener tareas' });
    res.json(rows);
  });
});

// Crear tarea
router.post('/', auth, (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'Título requerido' });
  db.run('INSERT INTO tasks (user_id, title) VALUES (?, ?)', [req.user.id, title], function(err) {
    if (err) return res.status(500).json({ error: 'Error al crear tarea' });
    res.json({ id: this.lastID, title, completed: 0 });
  });
});

// Editar tarea
router.put('/:id', auth, (req, res) => {
  const { title, completed } = req.body;
  db.run('UPDATE tasks SET title = ?, completed = ? WHERE id = ? AND user_id = ?', [title, completed ? 1 : 0, req.params.id, req.user.id], function(err) {
    if (err) return res.status(500).json({ error: 'Error al editar tarea' });
    res.json({ success: true });
  });
});

// Eliminar tarea
router.delete('/:id', auth, (req, res) => {
  db.run('DELETE FROM tasks WHERE id = ? AND user_id = ?', [req.params.id, req.user.id], function(err) {
    if (err) return res.status(500).json({ error: 'Error al eliminar tarea' });
    res.json({ success: true });
  });
});

module.exports = router;
