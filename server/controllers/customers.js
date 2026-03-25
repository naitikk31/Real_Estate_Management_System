// ===========================
// Customers Controller
// Full CRUD for the CUSTOMER table
// ===========================

const pool = require('../config/db');

// GET /api/customers — Get all customers
const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM CUSTOMER ORDER BY customer_id DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/customers/:id — Get single customer
const getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM CUSTOMER WHERE customer_id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Customer not found' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching customer:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/customers — Create new customer
const create = async (req, res) => {
  try {
    const { customer_id, name, phone, email, address } = req.body;
    await pool.query(
      'INSERT INTO CUSTOMER (customer_id, name, phone, email, address) VALUES (?, ?, ?, ?, ?)',
      [customer_id, name, phone, email, address]
    );
    res.status(201).json({ success: true, message: 'Customer created successfully' });
  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PUT /api/customers/:id — Update customer
const update = async (req, res) => {
  try {
    const { name, phone, email, address } = req.body;
    const [result] = await pool.query(
      'UPDATE CUSTOMER SET name = ?, phone = ?, email = ?, address = ? WHERE customer_id = ?',
      [name, phone, email, address, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Customer not found' });
    }
    res.json({ success: true, message: 'Customer updated successfully' });
  } catch (error) {
    console.error('Error updating customer:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// DELETE /api/customers/:id — Delete customer
const remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM CUSTOMER WHERE customer_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Customer not found' });
    }
    res.json({ success: true, message: 'Customer deleted successfully' });
  } catch (error) {
    console.error('Error deleting customer:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAll, getById, create, update, remove };
