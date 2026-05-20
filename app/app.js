const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Retry create table sampai MySQL benar-benar ready
function createUsersTable() {
  const createTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100)
    )
  `;

  db.query(createTable, (err) => {
    if (err) {
      console.log('MySQL not ready, retrying...');
      setTimeout(createUsersTable, 5000);
    } else {
      console.log('Users table ready');
    }
  });
}

// Delay sebelum create table
setTimeout(() => {
  createUsersTable();
}, 10000);

// GET users
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, result) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json(result);
    }
  });
});

// POST users
app.post('/users', (req, res) => {
  const { name, email } = req.body;

  db.query(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email],
    (err, result) => {
      if (err) {
        res.status(500).json(err);
      } else {
        res.json({
          message: 'User added successfully',
          id: result.insertId
        });
      }
    }
  );
});

// PUT users
app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  db.query(
    'UPDATE users SET name=?, email=? WHERE id=?',
    [name, email, id],
    (err) => {
      if (err) {
        res.status(500).json(err);
      } else {
        res.json({
          message: 'User updated successfully'
        });
      }
    }
  );
});

// DELETE users
app.delete('/users/:id', (req, res) => {
  const { id } = req.params;

  db.query(
    'DELETE FROM users WHERE id=?',
    [id],
    (err) => {
      if (err) {
        res.status(500).json(err);
      } else {
        res.json({
          message: 'User deleted successfully'
        });
      }
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});