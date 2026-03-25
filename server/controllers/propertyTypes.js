// ===========================
// Property Types Controller
// Full CRUD for the PROPERTY_TYPE table
// ===========================

const pool = require('../config/db');

// GET /api/property-types — Get all types
const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM PROPERTY_TYPE ORDER BY type_id');
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching property types:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/property-types/:id — Get single type
const getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM PROPERTY_TYPE WHERE type_id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Property type not found' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching property type:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/property-types — Create new type
const create = async (req, res) => {
  try {
    const { type_id, type_name } = req.body;
    await pool.query(
      'INSERT INTO PROPERTY_TYPE (type_id, type_name) VALUES (?, ?)',
      [type_id, type_name]
    );
    res.status(201).json({ success: true, message: 'Property type created successfully' });
  } catch (error) {
    console.error('Error creating property type:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PUT /api/property-types/:id — Update type
const update = async (req, res) => {
  try {
    const { type_name } = req.body;
    const [result] = await pool.query(
      'UPDATE PROPERTY_TYPE SET type_name = ? WHERE type_id = ?',
      [type_name, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Property type not found' });
    }
    res.json({ success: true, message: 'Property type updated successfully' });
  } catch (error) {
    console.error('Error updating property type:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// DELETE /api/property-types/:id — Delete type
const remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM PROPERTY_TYPE WHERE type_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Property type not found' });
    }
    res.json({ success: true, message: 'Property type deleted successfully' });
  } catch (error) {
    console.error('Error deleting property type:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAll, getById, create, update, remove };
