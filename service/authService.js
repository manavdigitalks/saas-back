const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { getMasterDb } = require('../config/masterDb');

const login = async (data, tenantDb, tenantInfo) => {
    const { email, password, role } = data;
    let user = null;
    let tenantId = null;

    if (role === 'superadmin') {
        const masterDb = await getMasterDb();
        const SuperAdmin = masterDb.model('SuperAdmin');
        user = await SuperAdmin.findOne({ email });
    } else {
        if (!tenantDb) throw new Error("Tenant slug missing in headers");
        const User = tenantDb.model('User');
        user = await User.findOne({ email });
        tenantId = tenantInfo?.id;
    }

    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
        { id: user._id, role: user.role, tenant_id: tenantId },
        process.env.JWT_SECRET_KEY,
        { expiresIn: '7d' }
    );

    return { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
};

module.exports = { login };
