const { getMasterDb } = require('../config/masterDb');
const { getTenantDb } = require('../config/tenantDb');

const tenantResolver = async (req, res, next) => {
    const slug = req.headers['x-tenant-slug'];
    
    if (!slug) {
        return next();
    }

    try {
        const masterDb = await getMasterDb();
        const Tenant = masterDb.model('Tenant');
        
        const tenant = await Tenant.findOne({ slug });
        if (!tenant) {
            return res.status(404).json({ status: "Fail", message: "Tenant not found" });
        }

        // Dynamic connection setup
        req.tenantDb = await getTenantDb(tenant.db_uri, tenant.db_name);
        req.tenant = tenant; 
        next();
    } catch (error) {
        console.error('Tenant Resolver Error:', error);
        res.status(500).json({ status: "Error", message: "Internal server error during tenant resolution" });
    }
};

module.exports = tenantResolver;
