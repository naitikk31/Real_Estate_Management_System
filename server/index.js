// ===========================
// Real Estate Management System — Server Entry Point
// Express server with CORS, JSON parsing, and API routes
// ===========================

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// ---- Middleware ----
app.use(cors());                          // Allow cross-origin requests from React
app.use(express.json());                  // Parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// ---- Import Auth Middleware ----
const authMiddleware = require('./middleware/auth');

// ---- API Routes ----
// Public routes (no auth required)
app.use('/api/auth', require('./routes/auth'));

// Protected routes (require JWT token)
app.use('/api/dashboard', authMiddleware, require('./routes/dashboard'));
app.use('/api/customers', authMiddleware, require('./routes/customers'));
app.use('/api/agents', authMiddleware, require('./routes/agents'));
app.use('/api/owners', authMiddleware, require('./routes/owners'));
app.use('/api/property-types', authMiddleware, require('./routes/propertyTypes'));
app.use('/api/properties', authMiddleware, require('./routes/properties'));
app.use('/api/transactions', authMiddleware, require('./routes/transactions'));
app.use('/api/payments', authMiddleware, require('./routes/payments'));
app.use('/api/visits', authMiddleware, require('./routes/visits'));

// ---- Health Check ----
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Real Estate API is running!' });
});

// ---- Start Server ----
app.listen(PORT, () => {
  console.log(`🏠 Real Estate API Server running on http://localhost:${PORT}`);
  console.log(`📋 Health check: http://localhost:${PORT}/api/health`);
});
