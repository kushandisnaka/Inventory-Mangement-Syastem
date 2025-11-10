const express = require('express');
const cors = require('cors');
const { query } = require('./db');

const app = express();
app.use(cors());
app.use(express.json()); // to parse JSON bodies

// --- Home route ---
app.get('/', (req, res) => {
  res.json([
    { "id":"1", "title":"Book Review: The Name of the Wind" },
    { "id":"2", "title":"Game Review: Pokemon Brilliant Diamond" },
    { "id":"3", "title":"Show Review: Alice in Borderland" }
  ]);
});

// --- Get all users ---
app.get('/users', async (req, res) => {
  try {
    const results = await query('SELECT id, username, email, role, created_at, updated_at FROM users');
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Get single user by ID ---
app.get('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const results = await query('SELECT id, username, email, role, created_at, updated_at FROM users WHERE id = ?', [id]);
    if (results.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json(results[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- User Login ---
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('Received login request for email:', email);

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    
    }

    // Find user by email and password
    const results = await query('SELECT id, username, email, role FROM users WHERE email = ? AND password = ?', [email, password]);
    
    if (results.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = results[0];
    console.log('Login successful for user:', user.username);
    
    res.json({ 
      message: 'Login successful', 
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Database error during login:', err);
    res.status(500).json({ error: err.message });
  }
});

// --- Create a new user (Sign Up) ---
app.post('/users', async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    console.log('Received signup request:', { username, email, role });

    if (!username || !email || !password || !role) {
      console.log('Missing required fields');
      return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = 'INSERT INTO users (username, email, password, role, created_at, updated_at) VALUES (?, ?, ?, ?, NOW(), NOW())';
    const result = await query(sql, [username, email, password, role]);
    
    console.log('User created successfully:', result.insertId);
    res.status(201).json({ message: 'User created', userId: result.insertId });
  } catch (err) {
    console.error('Database error during user creation:', err);
    res.status(500).json({ error: err.message });
  }
});

// --- Update user ---
app.put('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, password, role } = req.body;

    const sql = `
      UPDATE users 
      SET username = ?, email = ?, password = ?, role = ?, updated_at = NOW() 
      WHERE id = ?
    `;
    const result = await query(sql, [username, email, password, role, id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Delete user ---
app.delete('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM users WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(4000, () => {
  console.log('Listening for requests on port 4000');
});
