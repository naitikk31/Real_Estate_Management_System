// ===========================
// Visits Controller
// Full CRUD for the VISIT table
// ===========================

const pool = require('../config/db');

// GET /api/visits — Get all visits with property and customer details
const getAll = async (req, res) => {
  try {
    let query = `
      SELECT v.*, p.location AS property_location, p.price AS property_price, p.status AS property_status, c.name AS customer_name, c.phone AS customer_phone
      FROM VISIT v
      LEFT JOIN PROPERTY p ON v.property_id = p.property_id
      LEFT JOIN CUSTOMER c ON v.customer_id = c.customer_id
    `;
    const params = [];
    const { role, id } = req.user || {};

    if (role === 'customer') { query += ' WHERE v.customer_id = ?'; params.push(id); }
    else if (role === 'agent') { query += ' WHERE p.agent_id = ?'; params.push(id); }
    else if (role === 'owner') { query += ' WHERE p.owner_id = ?'; params.push(id); }

    query += ' ORDER BY v.visit_date DESC';
    const [rows] = await pool.query(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching visits:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/visits/:id — Get single visit
const getById = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT v.*,
             p.location AS property_location, p.price AS property_price,
             c.name AS customer_name, c.phone AS customer_phone
      FROM VISIT v
      LEFT JOIN PROPERTY p ON v.property_id = p.property_id
      LEFT JOIN CUSTOMER c ON v.customer_id = c.customer_id
      WHERE v.visit_id = ?
    `, [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Visit not found' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching visit:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/visits — Schedule a new visit
const create = async (req, res) => {
  try {
    if (req.user && (req.user.role === 'agent' || req.user.role === 'owner')) return res.status(403).json({ message: 'Forbidden' });
    let { visit_id, property_id, customer_id, visit_date } = req.body;
    if (req.user && req.user.role === 'customer') customer_id = req.user.id;
    await pool.query(
      'INSERT INTO VISIT (visit_id, property_id, customer_id, visit_date) VALUES (?, ?, ?, ?)',
      [visit_id, property_id, customer_id, visit_date]
    );
    res.status(201).json({ success: true, message: 'Visit scheduled successfully' });
  } catch (error) {
    console.error('Error creating visit:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PUT /api/visits/:id — Update visit
const update = async (req, res) => {
  try {
    if (req.user && (req.user.role === 'agent' || req.user.role === 'owner')) return res.status(403).json({ message: 'Forbidden' });
    const { property_id, customer_id, visit_date } = req.body;
    const [result] = await pool.query(
      'UPDATE VISIT SET property_id = ?, customer_id = ?, visit_date = ? WHERE visit_id = ?',
      [property_id, customer_id, visit_date, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Visit not found' });
    }
    res.json({ success: true, message: 'Visit updated successfully' });
  } catch (error) {
    console.error('Error updating visit:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// DELETE /api/visits/:id — Delete visit
const remove = async (req, res) => {
  try {
    if (req.user && (req.user.role === 'agent' || req.user.role === 'owner')) return res.status(403).json({ message: 'Forbidden' });
    let query = 'DELETE FROM VISIT WHERE visit_id = ?';
    let params = [req.params.id];
    if (req.user && req.user.role === 'customer') { query += ' AND customer_id = ?'; params.push(req.user.id); }
    const [result] = await pool.query(query, params);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Visit not found' });
    }
    res.json({ success: true, message: 'Visit deleted successfully' });
  } catch (error) {
    console.error('Error deleting visit:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAll, getById, create, update, remove };
