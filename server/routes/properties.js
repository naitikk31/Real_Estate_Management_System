// Property Routes — CRUD endpoints with filtering
const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, remove } = require('../controllers/properties');

router.get('/', getAll);       // Supports ?status=&type_id=&location=&min_price=&max_price=
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
