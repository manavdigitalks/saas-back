const express = require('express');
const router = express.Router();
const adminController = require('../controller/adminController');
const authMiddleware = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');

// Sirf Super Admin hi tenants manage kar sakta hai
router.post('/tenants', authMiddleware, roleGuard(['superadmin']), adminController.createTenant);
router.get('/tenants', authMiddleware, roleGuard(['superadmin']), adminController.getAllTenants);

// Cluster Management
router.post('/clusters', authMiddleware, roleGuard(['superadmin']), adminController.addCluster);
router.get('/clusters', authMiddleware, roleGuard(['superadmin']), adminController.getAllClusters);

module.exports = router;
