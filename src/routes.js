const express = require('express');
const pool = require('./db');
const router = express.Router();

router.get('/health', (req, res) => res.json({ ok: true }));

router.get('/tasks', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM tasks ORDER BY id');
  res.json(rows);
});

router.post('/tasks', async (req, res) => {
  const { title } = req.body;
  const { rows } = await pool.query(
    'INSERT INTO tasks (title, done) VALUES ($1, false) RETURNING *',
    [title]
  );
  res.status(201).json(rows[0]);
});

router.put('/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const { title, done } = req.body;
  const { rows } = await pool.query(
    'UPDATE tasks SET title = COALESCE($1, title), done = COALESCE($2, done) WHERE id=$3 RETURNING *',
    [title, done, id]
  );
  res.json(rows[0]);
});

router.delete('/tasks/:id', async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM tasks WHERE id=$1', [id]);
  res.json({ message: 'deleted' });
});

module.exports = router;
