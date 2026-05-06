const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { getMasterDb } = require('../config/masterDb');

const login = async (req, res) => {
    const { email, password, role } = req.body; // role: 'superadmin', 'admin', or 'staff'

    try {
        let user = null;
        let tenantId = null;

        if (role === 'superadmin') {
            // Master DB mein check karein
            const masterDb = await getMasterDb();
            const SuperAdmin = masterDb.model('SuperAdmin');
            user = await SuperAdmin.findOne({ email });
        } else {
            // Tenant DB mein check karein (Iske liye tenantResolver req.tenantDb de chuka hoga)
            if (!req.tenantDb) {
                return res.status(400).json({ status: "Fail", message: "Tenant slug missing in headers" });
            }
            const User = req.tenantDb.model('User');
            user = await User.findOne({ email });
            tenantId = req.tenant?.id;
        }

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ status: "Fail", message: "Invalid credentials" });
        }

        // Token generate karein
        const token = jwt.sign(
            { id: user._id, role: user.role, tenant_id: tenantId },
            process.env.JWT_SECRET_KEY,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            status: "Success",
            message: "Logged in successfully",
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ status: "Error", message: error.message });
    }
};

module.exports = { login };
