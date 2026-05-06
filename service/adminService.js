const { getMasterDb } = require('../config/masterDb');
const { getTenantDb } = require('../config/tenantDb');

const createTenant = async (data) => {
    const { company_name, slug, admin_name, admin_email, admin_password } = data;

    const masterDb = await getMasterDb();
    const Tenant = masterDb.model('Tenant');
    const Cluster = masterDb.model('Cluster');

    // 1. Check if slug exists
    const existingTenant = await Tenant.findOne({ slug });
    if (existingTenant) throw new Error("Slug already taken");

    // 2. Auto-pick cluster
    let cluster = await Cluster.findOne({ status: 'active', current_collections: { $lt: 450 } });
    if (!cluster) throw new Error("No active clusters available");

    const dbName = `tenant_${slug}`;
    const baseUri = cluster.uri.split('?')[0].replace(/\/+$/, '').split('/').slice(0, 3).join('/');

    // 3. Connect & Init Tenant Admin
    const tenantDb = await getTenantDb(baseUri, dbName);
    const User = tenantDb.model('User');

    await User.create({
        name: admin_name,
        email: admin_email,
        password: admin_password,
        role: 'admin'
    });

    // 4. Save Registry
    const newTenant = await Tenant.create({
        company_name,
        slug,
        db_name: dbName,
        db_uri: baseUri
    });

    // 5. Update Cluster Count
    cluster.current_collections += 2;
    if (cluster.current_collections >= cluster.max_collections) cluster.status = 'full';
    await cluster.save();

    return newTenant;
};

const getAllTenants = async () => {
    const masterDb = await getMasterDb();
    return await masterDb.model('Tenant').find();
};

const addCluster = async (data) => {
    const masterDb = await getMasterDb();
    const Cluster = masterDb.model('Cluster');
    return await Cluster.create(data);
};

const getAllClusters = async () => {
    const masterDb = await getMasterDb();
    return await masterDb.model('Cluster').find();
};

module.exports = { createTenant, getAllTenants, addCluster, getAllClusters };
