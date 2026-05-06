const mongoose = require('mongoose');
const TenantSchema = require('../model/master/Tenant');
const SuperAdminSchema = require('../model/master/SuperAdmin');
const ClusterSchema = require('../model/master/Cluster');

let masterConn = null;

const getMasterDb = async () => {
    if (masterConn) return masterConn;

    try {
        masterConn = await mongoose.createConnection(process.env.MASTER_DB_URI).asPromise();
        
        // Models register karna
        masterConn.model('Tenant', TenantSchema);
        masterConn.model('SuperAdmin', SuperAdminSchema);
        masterConn.model('Cluster', ClusterSchema);

        console.log('✅ Master DB Connected & Models Registered');
        return masterConn;
    } catch (error) {
        console.error('❌ Master DB Connection Error:', error);
        throw error;
    }
};

module.exports = { getMasterDb };
