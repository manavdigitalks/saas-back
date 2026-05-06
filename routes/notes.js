const express = require('express');
const router = express.Router();
const noteController = require('../controller/noteController');
const authMiddleware = require('../middleware/auth');

// Dono roles (Admin & Staff) notes manage kar sakte hain
router.post('/', authMiddleware, noteController.createNote);
router.get('/', authMiddleware, noteController.getNotes);
router.put('/:id', authMiddleware, noteController.updateNote);
router.delete('/:id', authMiddleware, noteController.deleteNote);

module.exports = router;
