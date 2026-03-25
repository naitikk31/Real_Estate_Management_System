// ===========================
// Property Owners Controller
// Full CRUD for the PROPERTY_OWNER table
// ===========================

const pool = require('../config/db');

// GET /api/owners — Get all owners
const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM PROPERTY_OWNER ORDER BY owner_id DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching owners:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/owners/:id — Get single owner
const getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM PROPERTY_OWNER WHERE owner_id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Owner not found' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching owner:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/owners — Create new owner
const create = async (req, res) => {
  try {
    const { owner_id, name, phone, email } = req.body;
    await pool.query(
      'INSERT INTO PROPERTY_OWNER (owner_id, name, phone, email) VALUES (?, ?, ?, ?)',
      [owner_id, name, phone, email]
    );
    res.status(201).json({ success: true, message: 'Owner created successfully' });
  } catch (error) {
    console.error('Error creating owner:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PUT /api/owners/:id — Update owner
const update = async (req, res) => {
  try {
    const { name, phone, email } = req.body;
    const [result] = await pool.query(
      'UPDATE PROPERTY_OWNER SET name = ?, phone = ?, email = ? WHERE owner_id = ?',
      [name, phone, email, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Owner not found' });
    }
    res.json({ success: true, message: 'Owner updated successfully' });
  } catch (error) {
    console.error('Error updating owner:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// DELETE /api/owners/:id — Delete owner
const remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM PROPERTY_OWNER WHERE owner_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Owner not found' });
    }
    res.json({ success: true, message: 'Owner deleted successfully' });
  } catch (error) {
    console.error('Error deleting owner:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAll, getById, create, update, remove };
