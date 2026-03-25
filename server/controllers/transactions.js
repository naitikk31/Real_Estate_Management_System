// ===========================
// Transactions Controller
// CRUD with JOINs for property, customer, agent details
// Automatically calculates agent commission
// ===========================

const pool = require('../config/db');

// Base query with JOINs for full transaction details
const BASE_QUERY = `
  SELECT t.*,
         p.location AS property_location, p.price AS property_price,
         c.name AS customer_name, c.phone AS customer_phone,
         a.name AS agent_name, a.commission_rate,
         ROUND(t.final_price * a.commission_rate / 100, 2) AS agent_commission
  FROM TRANSACTION t
  LEFT JOIN PROPERTY p ON t.property_id = p.property_id
  LEFT JOIN CUSTOMER c ON t.customer_id = c.customer_id
  LEFT JOIN AGENT a ON t.agent_id = a.agent_id
`;

// GET /api/transactions — Get all transactions
const getAll = async (req, res) => {
  try {
    let query = BASE_QUERY;
    const params = [];

    // Filter by customer_id if provided (transaction history per customer)
    if (req.query.customer_id) {
      query += ' WHERE t.customer_id = ?';
      params.push(req.query.customer_id);
    }

    query += ' ORDER BY t.transaction_date DESC';
    const [rows] = await pool.query(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/transactions/:id — Get single transaction
const getById = async (req, res) => {
  try {
    const [rows] = await pool.query(BASE_QUERY + ' WHERE t.transaction_id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching transaction:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/transactions — Create new transaction
const create = async (req, res) => {
  try {
    const { transaction_id, property_id, customer_id, agent_id, transaction_date, transaction_type, final_price } = req.body;

    // Insert the transaction
    await pool.query(
      'INSERT INTO TRANSACTION (transaction_id, property_id, customer_id, agent_id, transaction_date, transaction_type, final_price) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [transaction_id, property_id, customer_id, agent_id, transaction_date, transaction_type, final_price]
    );

    // Update property status based on transaction type
    const newStatus = transaction_type === 'Sale' ? 'Sold' : transaction_type === 'Rent' ? 'Rented' : 'Available';
    await pool.query('UPDATE PROPERTY SET status = ? WHERE property_id = ?', [newStatus, property_id]);

    res.status(201).json({ success: true, message: 'Transaction created successfully' });
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PUT /api/transactions/:id — Update transaction
const update = async (req, res) => {
  try {
    const { property_id, customer_id, agent_id, transaction_date, transaction_type, final_price } = req.body;
    const [result] = await pool.query(
      'UPDATE TRANSACTION SET property_id = ?, customer_id = ?, agent_id = ?, transaction_date = ?, transaction_type = ?, final_price = ? WHERE transaction_id = ?',
      [property_id, customer_id, agent_id, transaction_date, transaction_type, final_price, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }
    res.json({ success: true, message: 'Transaction updated successfully' });
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// DELETE /api/transactions/:id — Delete transaction
const remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM TRANSACTION WHERE transaction_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }
    res.json({ success: true, message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAll, getById, create, update, remove };
