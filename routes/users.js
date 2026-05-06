const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');
const authMiddleware = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');

// Sirf Tenant Admin hi staff bana sakta hai
router.post('/', authMiddleware, roleGuard(['admin']), userController.createStaff);
router.get('/', authMiddleware, roleGuard(['admin']), userController.getAllUsers);

module.exports = router;
