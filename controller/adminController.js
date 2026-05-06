const adminService = require('../service/adminService');

const createTenant = async (req, res) => {
    try {
        const tenant = await adminService.createTenant(req.body);
        res.status(201).json({ status: "Success", message: "Tenant created successfully", data: tenant });
    } catch (error) {
        res.status(400).json({ status: "Fail", message: error.message });
    }
};

const getAllTenants = async (req, res) => {
    try {
        const tenants = await adminService.getAllTenants();
        res.status(200).json({ status: "Success", data: tenants });
    } catch (error) {
        res.status(500).json({ status: "Error", message: error.message });
    }
};

const addCluster = async (req, res) => {
    try {
        const cluster = await adminService.addCluster(req.body);
        res.status(201).json({ status: 'Success', data: cluster });
    } catch (error) {
        res.status(400).json({ status: 'Fail', message: error.message });
    }
};

const getAllClusters = async (req, res) => {
    try {
        const clusters = await adminService.getAllClusters();
        res.status(200).json({ status: 'Success', data: clusters });
    } catch (error) {
        res.status(500).json({ status: 'Error', message: error.message });
    }
};

module.exports = { createTenant, getAllTenants, addCluster, getAllClusters };
