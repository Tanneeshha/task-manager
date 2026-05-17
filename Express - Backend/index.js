const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Database Connection
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
}).promise();

// GET: Fetch all todos
app.get('/todos', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM todos ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Add a new todo
app.post('/todos', async (req, res) => {
    const { title,description,priority } = req.body.formData;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    if (!description) description = "";
    if (!priority) priority = "Normal";
    try {
        const [result] = await db.query('INSERT INTO todos (Title, Description, Priority) VALUES (?, ?, ?)', [title,description,priority]);
        res.status(201).json({ id: result.insertId, title, completed: false });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT: Toggle completed status
app.put('/todos/:id', async (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    try {
        await db.query('UPDATE todos SET status = ? WHERE id = ?', [completed, id]);
        res.json({ id, completed });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE: Remove a todo
app.delete('/todos/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM todos WHERE id = ?', [id]);
        res.json({ message: 'Todo deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
