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

module.exports = { createTenant, getAllTenants };
