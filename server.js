const express = require('express');
const app = express();

app.use(express.json());  // To parse JSON bodies

let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

// GET /users - Return all users
app.get('/users', (req, res) => {
  res.json(users);
});

// GET /users/:id - Return a user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send('User not found');
  res.json(user);
});

// POST /users - Add a new user
app.post('/users', (req, res) => {
  const user = { id: users.length + 1, name: req.body.name };
  users.push(user);
  res.status(201).json(user);
});

// Start the server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});