const { Schema } = require('mongoose');

const NoteSchema = new Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    created_by: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }
});

NoteSchema.pre('save', function (next) {
    this.updated_at = Date.now();
    next();
});

module.exports = NoteSchema;
