// ===========================
// Payments Controller
// Full CRUD for the PAYMENT table
// ===========================

const pool = require('../config/db');

// GET /api/payments — Get all payments with transaction details
const getAll = async (req, res) => {
  try {
    let query = `
      SELECT pay.*, t.transaction_type, t.final_price, t.transaction_date AS txn_date, c.name AS customer_name, p.location AS property_location
      FROM PAYMENT pay
      LEFT JOIN TRANSACTION t ON pay.transaction_id = t.transaction_id
      LEFT JOIN CUSTOMER c ON t.customer_id = c.customer_id
      LEFT JOIN PROPERTY p ON t.property_id = p.property_id
    `;
    const params = [];
    const { role, id } = req.user || {};

    if (role === 'customer') { query += ' WHERE t.customer_id = ?'; params.push(id); }
    else if (role === 'agent') { query += ' WHERE t.agent_id = ?'; params.push(id); }
    else if (role === 'owner') { query += ' WHERE p.owner_id = ?'; params.push(id); }

    query += ' ORDER BY pay.payment_date DESC';
    const [rows] = await pool.query(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching payments:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/payments/:id — Get single payment
const getById = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT pay.*, 
             t.transaction_type, t.final_price,
             c.name AS customer_name,
             p.location AS property_location
      FROM PAYMENT pay
      LEFT JOIN TRANSACTION t ON pay.transaction_id = t.transaction_id
      LEFT JOIN CUSTOMER c ON t.customer_id = c.customer_id
      LEFT JOIN PROPERTY p ON t.property_id = p.property_id
      WHERE pay.payment_id = ?
    `, [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching payment:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/payments — Create new payment
const create = async (req, res) => {
  try {
    if (req.user && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const { payment_id, transaction_id, amount, payment_date, payment_mode } = req.body;
    await pool.query(
      'INSERT INTO PAYMENT (payment_id, transaction_id, amount, payment_date, payment_mode) VALUES (?, ?, ?, ?, ?)',
      [payment_id, transaction_id, amount, payment_date, payment_mode]
    );
    res.status(201).json({ success: true, message: 'Payment recorded successfully' });
  } catch (error) {
    console.error('Error creating payment:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PUT /api/payments/:id — Update payment
const update = async (req, res) => {
  try {
    if (req.user && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const { transaction_id, amount, payment_date, payment_mode } = req.body;
    const [result] = await pool.query(
      'UPDATE PAYMENT SET transaction_id = ?, amount = ?, payment_date = ?, payment_mode = ? WHERE payment_id = ?',
      [transaction_id, amount, payment_date, payment_mode, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }
    res.json({ success: true, message: 'Payment updated successfully' });
  } catch (error) {
    console.error('Error updating payment:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// DELETE /api/payments/:id — Delete payment
const remove = async (req, res) => {
  try {
    if (req.user && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const [result] = await pool.query('DELETE FROM PAYMENT WHERE payment_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }
    res.json({ success: true, message: 'Payment deleted successfully' });
  } catch (error) {
    console.error('Error deleting payment:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAll, getById, create, update, remove };
