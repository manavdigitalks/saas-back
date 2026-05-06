const { getMasterDb } = require('../config/masterDb');
const { getTenantDb } = require('../config/tenantDb');

// Tenant create karne ka main logic
const createTenant = async (req, res) => {
    const { company_name, slug, admin_name, admin_email, admin_password } = req.body;

    try {
        const masterDb = await getMasterDb();
        const Tenant = masterDb.model('Tenant');
        const Cluster = masterDb.model('Cluster');

        // 1. Check if slug already exists
        const existingTenant = await Tenant.findOne({ slug });
        if (existingTenant) return res.status(400).json({ status: "Fail", message: "Slug already taken" });

        // 2. Auto-pick an active cluster
        let cluster = await Cluster.findOne({ status: 'active', current_collections: { $lt: 450 } });
        
        if (!cluster) {
            return res.status(500).json({ status: "Fail", message: "No active clusters available. Please contact support." });
        }

        const dbName = `tenant_${slug}`;
        
        // Base URI nikalna (e.g., mongodb+srv://user:pass@cluster.net)
        const baseUri = cluster.uri.split('?')[0].replace(/\/+$/, '').split('/').slice(0, 3).join('/');

        // 3. Connect to the new tenant DB to initialize it
        const tenantDb = await getTenantDb(baseUri, dbName);
        const User = tenantDb.model('User');

        // 4. Create the first Client Admin user for this tenant
        await User.create({
            name: admin_name,
            email: admin_email,
            password: admin_password,
            role: 'admin'
        });

        // 5. Save tenant registry in Master DB
        await Tenant.create({
            company_name,
            slug,
            db_name: dbName,
            db_uri: baseUri // Store only base URI
        });

        // 6. Increment collection count in cluster
        cluster.current_collections += 2; // User and Note collections
        if (cluster.current_collections >= cluster.max_collections) {
            cluster.status = 'full';
        }
        await cluster.save();

        res.status(201).json({ status: "Success", message: "Tenant created successfully", data: { slug, dbName } });

    } catch (error) {
        console.error('Create Tenant Error:', error);
        res.status(500).json({ status: "Error", message: error.message });
    }
};

const getAllTenants = async (req, res) => {
    try {
        const masterDb = await getMasterDb();
        const Tenant = masterDb.model('Tenant');
        const tenants = await Tenant.find();
        res.status(200).json({ status: "Success", data: tenants });
    } catch (error) {
        res.status(500).json({ status: "Error", message: error.message });
    }
};

module.exports = { createTenant, getAllTenants };
