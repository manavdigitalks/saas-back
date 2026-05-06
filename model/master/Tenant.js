const { Schema } = require('mongoose');

const TenantSchema = new Schema({
    company_name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    db_name: { type: String, required: true },
    db_uri: { type: String, required: true },
    created_at: { type: Date, default: Date.now }
});

module.exports = TenantSchema;
