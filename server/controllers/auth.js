// ===========================
// Auth Controller
// Handles admin login and registration
// ===========================

const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// POST /api/auth/login — Multi-role login
const login = async (req, res) => {
  try {
    const { username, password, role = 'admin' } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username/Email and password are required' });
    }

    let query = '';
    if (role === 'admin') query = 'SELECT * FROM ADMIN_USER WHERE username = ?';
    else if (role === 'customer') query = 'SELECT * FROM CUSTOMER WHERE email = ?';
    else if (role === 'agent') query = 'SELECT * FROM AGENT WHERE email = ?';
    else if (role === 'owner') query = 'SELECT * FROM PROPERTY_OWNER WHERE email = ?';
    else return res.status(400).json({ success: false, message: 'Invalid role' });

    const [rows] = await pool.query(query, [username]);

    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const userRecord = rows[0];

    const isMatch = await bcrypt.compare(password, userRecord.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const idField = role === 'admin' ? 'admin_id' : role === 'customer' ? 'customer_id' : role === 'agent' ? 'agent_id' : 'owner_id';
    
    const payload = {
      id: userRecord[idField],
      username: userRecord.username || userRecord.email,
      name: userRecord.name,
      role: role
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: payload
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/auth/register — Register new admin
const register = async (req, res) => {
  try {
    const { username, password, name } = req.body;

    if (!username || !password || !name) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    // Check if username already exists
    const [existing] = await pool.query('SELECT admin_id FROM ADMIN_USER WHERE username = ?', [username]);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Username already exists' });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert new admin
    await pool.query(
      'INSERT INTO ADMIN_USER (username, password, name) VALUES (?, ?, ?)',
      [username, hashedPassword, name]
    );

    res.status(201).json({ success: true, message: 'Admin registered successfully' });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { login, register };
