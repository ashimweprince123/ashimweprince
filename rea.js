const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(bodyParser.json());

// Create DB connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'prince'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// CREATE (Insert)
app.post('/users/:id', (req, res) => {
  const { name, email } = req.body;
  const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
  
  db.query(sql, [name, email], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ message: 'User added', id: result.insertId });
  });
});

// READ (Select all)
app.get('/users/:id', (req, res) => {
  const sql = 'SELECT * FROM users';
  
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.send(results);
  });
});

// READ (Select one)
app.get('/users/:id', (req, res) => {
  const sql = 'SELECT * FROM users WHERE id = ?';
  
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result[0]);
  });
});

// UPDATE
app.put('/users/:id', (req, res) => {
  const { name, email } = req.body;
  const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
  
  db.query(sql, [name, email, req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send('User updated');
  });
});

// DELETE
app.delete('/users/:id', (req, res) => {
  const sql = 'DELETE FROM users WHERE id = ?';
  
  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send('User deleted');
  });
});

// Start server
app.listen(3000, () => {
  console.log(`Server running on http://localhost:3000`);
});