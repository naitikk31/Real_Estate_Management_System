// ===========================
// Dashboard Controller
// Aggregated stats for the dashboard page
// ===========================

const pool = require('../config/db');

// GET /api/dashboard/stats — Get role-based dashboard statistics
const getStats = async (req, res) => {
  try {
    const { id, role } = req.user;

    if (role === 'admin') {
      const [[prop],[cust],[agent],[trans],[rev],[propStat],[recent],[types],[monthly]] = await Promise.all([
        pool.query('SELECT COUNT(*) AS total FROM PROPERTY'),
        pool.query('SELECT COUNT(*) AS total FROM CUSTOMER'),
        pool.query('SELECT COUNT(*) AS total FROM AGENT'),
        pool.query('SELECT COUNT(*) AS total_transactions, COALESCE(SUM(final_price), 0) AS total_value FROM TRANSACTION'),
        pool.query('SELECT COALESCE(SUM(amount), 0) AS total_revenue FROM PAYMENT'),
        pool.query('SELECT status, COUNT(*) AS count FROM PROPERTY GROUP BY status'),
        pool.query(`SELECT t.transaction_id, t.transaction_date, t.transaction_type, t.final_price, c.name AS customer_name, p.location AS property_location FROM TRANSACTION t LEFT JOIN CUSTOMER c ON t.customer_id = c.customer_id LEFT JOIN PROPERTY p ON t.property_id = p.property_id ORDER BY t.transaction_date DESC LIMIT 5`),
        pool.query(`SELECT pt.type_name, COUNT(p.property_id) AS count FROM PROPERTY_TYPE pt LEFT JOIN PROPERTY p ON pt.type_id = p.type_id GROUP BY pt.type_id, pt.type_name`),
        pool.query(`SELECT DATE_FORMAT(payment_date, '%Y-%m') AS month, SUM(amount) AS revenue FROM PAYMENT GROUP BY DATE_FORMAT(payment_date, '%Y-%m') ORDER BY month DESC LIMIT 6`)
      ]);
      return res.json({ success: true, data: {
        totalProperties: prop[0].total, totalCustomers: cust[0].total, totalAgents: agent[0].total,
        totalTransactions: trans[0].total_transactions, totalTransactionValue: trans[0].total_value,
        totalRevenue: rev[0].total_revenue, propertyStatusBreakdown: propStat, recentTransactions: recent,
        propertyTypeBreakdown: types, monthlyRevenue: monthly
      }});
    }

    if (role === 'agent') {
      const [[prop],[trans],[recent]] = await Promise.all([
        pool.query('SELECT COUNT(*) as total FROM PROPERTY WHERE agent_id = ?', [id]),
        pool.query('SELECT COUNT(*) as total_transactions, COALESCE(SUM(final_price), 0) as total_value FROM TRANSACTION WHERE agent_id = ?', [id]),
        pool.query('SELECT t.transaction_id, t.transaction_date, t.final_price, p.location as property_location FROM TRANSACTION t JOIN PROPERTY p ON t.property_id = p.property_id WHERE t.agent_id = ? ORDER BY t.transaction_date DESC LIMIT 5', [id])
      ]);
      return res.json({ success: true, data: {
        totalProperties: prop[0].total, totalTransactions: trans[0].total_transactions,
        totalTransactionValue: trans[0].total_value, recentTransactions: recent,
        propertyStatusBreakdown: [], propertyTypeBreakdown: [], monthlyRevenue: []
      }});
    }

    if (role === 'owner') {
      const [[prop],[trans],[recent]] = await Promise.all([
        pool.query('SELECT COUNT(*) as total FROM PROPERTY WHERE owner_id = ?', [id]),
        pool.query('SELECT COUNT(*) as total_transactions, COALESCE(SUM(t.final_price), 0) as total_value FROM TRANSACTION t JOIN PROPERTY p ON t.property_id = p.property_id WHERE p.owner_id = ?', [id]),
        pool.query('SELECT t.transaction_id, t.transaction_date, t.final_price, p.location as property_location FROM TRANSACTION t JOIN PROPERTY p ON t.property_id = p.property_id WHERE p.owner_id = ? ORDER BY t.transaction_date DESC LIMIT 5', [id])
      ]);
      return res.json({ success: true, data: {
        totalProperties: prop[0].total, totalTransactions: trans[0].total_transactions,
        totalTransactionValue: trans[0].total_value, recentTransactions: recent,
        propertyStatusBreakdown: [], propertyTypeBreakdown: [], monthlyRevenue: []
      }});
    }

    if (role === 'customer') {
      const [[prop],[trans],[recent]] = await Promise.all([
        pool.query("SELECT COUNT(*) as total FROM PROPERTY WHERE status = 'Available'"),
        pool.query('SELECT COUNT(*) as total_transactions, COALESCE(SUM(final_price), 0) as total_value FROM TRANSACTION WHERE customer_id = ?', [id]),
        pool.query('SELECT t.transaction_id, t.transaction_date, t.final_price, p.location as property_location FROM TRANSACTION t JOIN PROPERTY p ON t.property_id = p.property_id WHERE t.customer_id = ? ORDER BY t.transaction_date DESC LIMIT 5', [id])
      ]);
      return res.json({ success: true, data: {
        totalProperties: prop[0].total, totalTransactions: trans[0].total_transactions,
        totalTransactionValue: trans[0].total_value, recentTransactions: recent,
        propertyStatusBreakdown: [], propertyTypeBreakdown: [], monthlyRevenue: []
      }});
    }

  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getStats };
