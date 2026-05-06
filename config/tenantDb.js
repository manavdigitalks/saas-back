const mongoose = require('mongoose');
const UserSchema = require('../model/tenant/User');
const NoteSchema = require('../model/tenant/Note');

const tenantConnections = new Map();

const getTenantDb = async (dbUri, dbName) => {
    const cacheKey = `${dbUri}/${dbName}`;
    
    if (tenantConnections.has(cacheKey)) {
        return tenantConnections.get(cacheKey);
    }

    try {
        const conn = await mongoose.createConnection(`${dbUri}/${dbName}`).asPromise();
        
        // Models ko iss specific connection ke liye register karna
        conn.model('User', UserSchema);
        conn.model('Note', NoteSchema);

        tenantConnections.set(cacheKey, conn);
        console.log(`✅ Connected to Tenant DB: ${dbName}`);
        return conn;
    } catch (error) {
        console.error(`❌ Tenant DB Connection Error (${dbName}):`, error);
        throw error;
    }
};

module.exports = { getTenantDb };
