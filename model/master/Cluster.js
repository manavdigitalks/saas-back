const { Schema } = require('mongoose');

const ClusterSchema = new Schema({
    name: { type: String, required: true },
    uri: { type: String, required: true },
    status: { type: String, enum: ['active', 'full'], default: 'active' },
    current_collections: { type: Number, default: 0 },
    max_collections: { type: Number, default: 450 }
});

module.exports = ClusterSchema;
