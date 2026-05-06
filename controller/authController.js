const authService = require('../service/authService');

const login = async (req, res) => {
    try {
        const result = await authService.login(req.body, req.tenantDb, req.tenant);
        res.status(200).json({ status: "Success", ...result });
    } catch (error) {
        res.status(401).json({ status: "Fail", message: error.message });
    }
};

module.exports = { login };
