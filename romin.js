const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

app.use(express.json());

// Create DB connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'prince'
});

// Connect to DB
db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL database');
});


// =======================
// CREATE USER
// =======================
app.post('/users', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }

  const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';

  db.query(sql, [name, email], (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: 'User created',
      userId: result.insertId
    });
  });
});


// =======================
// GET ALL USERS
// =======================
app.get('/users', (req, res) => {
  const sql = 'SELECT * FROM users';

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);

    res.json(results);
  });
});


// =======================
// GET SINGLE USER
// =======================
app.get('/users/:id', (req, res) => {
  const sql = 'SELECT * FROM users WHERE id = ?';

  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(results[0]);
  });
});


// =======================
// UPDATE USER
// =======================
app.put('/users/:id', (req, res) => {
  const { name, email } = req.body;

  const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';

  db.query(sql, [name, email, req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User updated' });
  });
});


// =======================
// DELETE USER
// =======================
app.delete('/users/:id', (req, res) => {
  const sql = 'DELETE FROM users WHERE id = ?';

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted' });
  });
});


// =======================
// START SERVER
// =======================
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});