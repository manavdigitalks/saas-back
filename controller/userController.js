const userService = require('../service/userService');

const createStaff = async (req, res) => {
    try {
        const staff = await userService.createStaff(req.body, req.tenantDb);
        res.status(201).json({ status: "Success", data: staff });
    } catch (error) {
        res.status(400).json({ status: "Fail", message: error.message });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAllUsers(req.tenantDb);
        res.status(200).json({ status: "Success", data: users });
    } catch (error) {
        res.status(500).json({ status: "Error", message: error.message });
    }
};

module.exports = { createStaff, getAllUsers };
