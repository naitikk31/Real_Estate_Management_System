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

    // Role-based isolation
    const { role, id } = req.user || {};
    if (role === 'agent') {
      conditions.push('p.agent_id = ?');
      params.push(id);
    } else if (role === 'owner') {
      conditions.push('p.owner_id = ?');
      params.push(id);
    } else if (role === 'customer') {
      // Customers only see Available properties
      conditions.push("p.status = 'Available'");
    }

    // Apply filters from query string
    if (req.query.status && role !== 'customer') {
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
    if (req.user && req.user.role === 'customer') return res.status(403).json({ message: 'Forbidden' });
    
    let { property_id, owner_id, type_id, agent_id, location, price, status } = req.body;
    
    // Auto-assign ownership and agency if logged in as such
    if (req.user && req.user.role === 'agent') agent_id = req.user.id;
    if (req.user && req.user.role === 'owner') owner_id = req.user.id;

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
    if (req.user && req.user.role === 'customer') return res.status(403).json({ message: 'Forbidden' });
    
    let { owner_id, type_id, agent_id, location, price, status } = req.body;
    
    let query = 'UPDATE PROPERTY SET owner_id = ?, type_id = ?, agent_id = ?, location = ?, price = ?, status = ? WHERE property_id = ?';
    let params = [owner_id, type_id, agent_id, location, price, status, req.params.id];

    // Enforce ownership
    if (req.user && req.user.role === 'agent') {
      query += ' AND agent_id = ?'; params.push(req.user.id);
    } else if (req.user && req.user.role === 'owner') {
      query += ' AND owner_id = ?'; params.push(req.user.id);
    }

    const [result] = await pool.query(query, params);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Property not found or access denied' });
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
    if (req.user && req.user.role === 'customer') return res.status(403).json({ message: 'Forbidden' });

    let query = 'DELETE FROM PROPERTY WHERE property_id = ?';
    let params = [req.params.id];

    if (req.user && req.user.role === 'agent') {
      query += ' AND agent_id = ?'; params.push(req.user.id);
    } else if (req.user && req.user.role === 'owner') {
      query += ' AND owner_id = ?'; params.push(req.user.id);
    }

    const [result] = await pool.query(query, params);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Property not found or access denied' });
    }
    res.json({ success: true, message: 'Property deleted successfully' });
  } catch (error) {
    console.error('Error deleting property:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAll, getById, create, update, remove };
