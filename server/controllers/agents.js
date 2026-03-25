// ===========================
// Agents Controller
// CRUD + commission summary for AGENT table
// ===========================

const pool = require('../config/db');

// GET /api/agents — Get all agents
const getAll = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM AGENT ORDER BY agent_id DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching agents:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/agents/:id — Get single agent with commission summary
const getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM AGENT WHERE agent_id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Agent not found' });
    }

    // Calculate total commission earned from transactions
    const [commissions] = await pool.query(
      `SELECT SUM(t.final_price * a.commission_rate / 100) AS total_commission,
              COUNT(t.transaction_id) AS total_deals
       FROM TRANSACTION t
       JOIN AGENT a ON t.agent_id = a.agent_id
       WHERE a.agent_id = ?`,
      [req.params.id]
    );

    res.json({
      success: true,
      data: {
        ...rows[0],
        total_commission: commissions[0].total_commission || 0,
        total_deals: commissions[0].total_deals || 0
      }
    });
  } catch (error) {
    console.error('Error fetching agent:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/agents — Create new agent
const create = async (req, res) => {
  try {
    const { agent_id, name, phone, email, commission_rate } = req.body;
    await pool.query(
      'INSERT INTO AGENT (agent_id, name, phone, email, commission_rate) VALUES (?, ?, ?, ?, ?)',
      [agent_id, name, phone, email, commission_rate]
    );
    res.status(201).json({ success: true, message: 'Agent created successfully' });
  } catch (error) {
    console.error('Error creating agent:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PUT /api/agents/:id — Update agent
const update = async (req, res) => {
  try {
    const { name, phone, email, commission_rate } = req.body;
    const [result] = await pool.query(
      'UPDATE AGENT SET name = ?, phone = ?, email = ?, commission_rate = ? WHERE agent_id = ?',
      [name, phone, email, commission_rate, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Agent not found' });
    }
    res.json({ success: true, message: 'Agent updated successfully' });
  } catch (error) {
    console.error('Error updating agent:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// DELETE /api/agents/:id — Delete agent
const remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM AGENT WHERE agent_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Agent not found' });
    }
    res.json({ success: true, message: 'Agent deleted successfully' });
  } catch (error) {
    console.error('Error deleting agent:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAll, getById, create, update, remove };
