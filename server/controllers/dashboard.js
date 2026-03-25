// ===========================
// Dashboard Controller
// Aggregated stats for the dashboard page
// ===========================

const pool = require('../config/db');

// GET /api/dashboard/stats — Get all dashboard statistics
const getStats = async (req, res) => {
  try {
    // Run all queries in parallel for better performance
    const [
      [propertyCount],
      [customerCount],
      [agentCount],
      [transactionStats],
      [revenueStats],
      [propertyStatus],
      [recentTransactions],
      [propertyTypes],
      [monthlyRevenue]
    ] = await Promise.all([
      // Total properties
      pool.query('SELECT COUNT(*) AS total FROM PROPERTY'),
      // Total customers
      pool.query('SELECT COUNT(*) AS total FROM CUSTOMER'),
      // Total agents
      pool.query('SELECT COUNT(*) AS total FROM AGENT'),
      // Transaction count and total value
      pool.query('SELECT COUNT(*) AS total_transactions, COALESCE(SUM(final_price), 0) AS total_value FROM TRANSACTION'),
      // Total revenue from payments
      pool.query('SELECT COALESCE(SUM(amount), 0) AS total_revenue FROM PAYMENT'),
      // Property status breakdown (for pie chart)
      pool.query('SELECT status, COUNT(*) AS count FROM PROPERTY GROUP BY status'),
      // Recent 5 transactions with details
      pool.query(`
        SELECT t.transaction_id, t.transaction_date, t.transaction_type, t.final_price,
               c.name AS customer_name, p.location AS property_location
        FROM TRANSACTION t
        LEFT JOIN CUSTOMER c ON t.customer_id = c.customer_id
        LEFT JOIN PROPERTY p ON t.property_id = p.property_id
        ORDER BY t.transaction_date DESC LIMIT 5
      `),
      // Properties per type (for bar chart)
      pool.query(`
        SELECT pt.type_name, COUNT(p.property_id) AS count
        FROM PROPERTY_TYPE pt
        LEFT JOIN PROPERTY p ON pt.type_id = p.type_id
        GROUP BY pt.type_id, pt.type_name
      `),
      // Monthly revenue (for bar chart)
      pool.query(`
        SELECT DATE_FORMAT(payment_date, '%Y-%m') AS month,
               SUM(amount) AS revenue
        FROM PAYMENT
        GROUP BY DATE_FORMAT(payment_date, '%Y-%m')
        ORDER BY month DESC
        LIMIT 6
      `)
    ]);

    res.json({
      success: true,
      data: {
        totalProperties: propertyCount[0].total,
        totalCustomers: customerCount[0].total,
        totalAgents: agentCount[0].total,
        totalTransactions: transactionStats[0].total_transactions,
        totalTransactionValue: transactionStats[0].total_value,
        totalRevenue: revenueStats[0].total_revenue,
        propertyStatusBreakdown: propertyStatus,
        recentTransactions: recentTransactions,
        propertyTypeBreakdown: propertyTypes,
        monthlyRevenue: monthlyRevenue
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getStats };
