require('dotenv').config();
const mongoose = require('mongoose');
const { getMasterDb } = require('../config/masterDb');

const seed = async () => {
    try {
        const masterDb = await getMasterDb();
        const SuperAdmin = masterDb.model('SuperAdmin');
        const Cluster = masterDb.model('Cluster');

        // 1. Create Super Admin
        const adminExists = await SuperAdmin.findOne({ email: 'admin@saas.com' });
        if (!adminExists) {
            await SuperAdmin.create({
                name: 'System Admin',
                email: 'admin@saas.com',
                password: 'AdminPassword@123',
                role: 'superadmin'
            });
            console.log('✅ Super Admin created: admin@saas.com / AdminPassword@123');
        }

        // 2. Create Initial Cluster (Local or Atlas)
        const clusterExists = await Cluster.findOne({ uri: process.env.MASTER_DB_URI });
        if (!clusterExists) {
            await Cluster.create({
                uri: process.env.MASTER_DB_URI, // Filhaal master DB cluster ko hi default rakhte hain
                status: 'active',
                current_collections: 0,
                max_collections: 450
            });
            console.log('✅ Initial Cluster registered in pool');
        }

        console.log('🚀 Seeding complete! You can now start the server.');
        process.exit();
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seed();
