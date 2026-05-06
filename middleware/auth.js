const jwt = require("jsonwebtoken");
const { getMasterDb } = require("../config/masterDb");

async function authMiddleware(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ status: "Fail", message: "Authentication required" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = decoded; // { id, role, tenant_id }

        // Case 1: Super Admin (Master DB verification)
        if (decoded.role === 'superadmin') {
            const masterDb = await getMasterDb();
            const SuperAdmin = masterDb.model('SuperAdmin');
            const admin = await SuperAdmin.findById(decoded.id).select("-password");
            if (!admin) return res.status(401).json({ status: "Fail", message: "Invalid Super Admin session" });
            req.admin = admin;
            return next();
        }

        // Case 2: Tenant User (Tenant DB verification)
        if (!req.tenantDb) {
            return res.status(400).json({ status: "Fail", message: "Tenant context missing" });
        }

        const User = req.tenantDb.model('User');
        const user = await User.findById(decoded.id).select("-password");
        
        if (!user) {
            return res.status(401).json({ status: "Fail", message: "User not found in this tenant" });
        }

        req.userDetails = user;
        next();
    } catch (err) {
        res.status(401).json({ status: "Fail", message: "Invalid or expired token" });
    }
}

module.exports = authMiddleware;
