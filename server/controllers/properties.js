// ===========================
// Properties Controller
// CRUD with JOINs for owner, type, agent details
// Supports filtering by price, location, type, status
// ===========================

const pool = require('../config/db');

// Base query with JOINs to get full property details
const BASE_QUERY = `
  SELECT p.*, 
         po.name AS owner_name, po.phone AS owner_phone,
         pt.type_name,
         a.name AS agent_name, a.commission_rate
  FROM PROPERTY p
  LEFT JOIN PROPERTY_OWNER po ON p.owner_id = po.owner_id
  LEFT JOIN PROPERTY_TYPE pt ON p.type_id = pt.type_id
  LEFT JOIN AGENT a ON p.agent_id = a.agent_id
`;

// GET /api/properties — Get all properties with optional filters
const getAll = async (req, res) => {
  try {
    let query = BASE_QUERY;
    const params = [];
    const conditions = [];

    // Apply filters from query string
    if (req.query.status) {
      conditions.push('p.status = ?');
      params.push(req.query.status);
    }
    if (req.query.type_id) {
      conditions.push('p.type_id = ?');
      params.push(req.query.type_id);
    }
    if (req.query.location) {
      conditions.push('p.location LIKE ?');
      params.push(`%${req.query.location}%`);
    }
    if (req.query.min_price) {
      conditions.push('p.price >= ?');
      params.push(req.query.min_price);
    }
    if (req.query.max_price) {
      conditions.push('p.price <= ?');
      params.push(req.query.max_price);
    }

    // Add WHERE clause if there are filters
    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY p.property_id DESC';

    const [rows] = await pool.query(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/properties/:id — Get single property
const getById = async (req, res) => {
  try {
    const [rows] = await pool.query(BASE_QUERY + ' WHERE p.property_id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Property not found' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching property:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/properties — Create new property
const create = async (req, res) => {
  try {
    const { property_id, owner_id, type_id, agent_id, location, price, status } = req.body;
    await pool.query(
      'INSERT INTO PROPERTY (property_id, owner_id, type_id, agent_id, location, price, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [property_id, owner_id, type_id, agent_id, location, price, status || 'Available']
    );
    res.status(201).json({ success: true, message: 'Property created successfully' });
  } catch (error) {
    console.error('Error creating property:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PUT /api/properties/:id — Update property
const update = async (req, res) => {
  try {
    const { owner_id, type_id, agent_id, location, price, status } = req.body;
    const [result] = await pool.query(
      'UPDATE PROPERTY SET owner_id = ?, type_id = ?, agent_id = ?, location = ?, price = ?, status = ? WHERE property_id = ?',
      [owner_id, type_id, agent_id, location, price, status, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Property not found' });
    }
    res.json({ success: true, message: 'Property updated successfully' });
  } catch (error) {
    console.error('Error updating property:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// DELETE /api/properties/:id — Delete property
const remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM PROPERTY WHERE property_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Property not found' });
    }
    res.json({ success: true, message: 'Property deleted successfully' });
  } catch (error) {
    console.error('Error deleting property:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAll, getById, create, update, remove };
