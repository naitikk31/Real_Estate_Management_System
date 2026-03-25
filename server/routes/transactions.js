// Transaction Routes — CRUD endpoints
const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, remove } = require('../controllers/transactions');

router.get('/', getAll);       // Supports ?customer_id= for per-customer history
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
