const createNote = async (data, userId, tenantDb) => {
    const { title, content } = data;
    const Note = tenantDb.model('Note');
    return await Note.create({ title, content, created_by: userId });
};

const getNotes = async (user, tenantDb) => {
    const Note = tenantDb.model('Note');
    let query = {};
    if (user.role === 'staff') query.created_by = user.id;
    return await Note.find(query).populate('created_by', 'name email');
};

const updateNote = async (id, data, user, tenantDb) => {
    const Note = tenantDb.model('Note');
    let query = { _id: id };
    if (user.role === 'staff') query.created_by = user.id;
    return await Note.findOneAndUpdate(query, data, { new: true });
};

const deleteNote = async (id, user, tenantDb) => {
    const Note = tenantDb.model('Note');
    let query = { _id: id };
    if (user.role === 'staff') query.created_by = user.id;
    return await Note.findOneAndDelete(query);
};

module.exports = { createNote, getNotes, updateNote, deleteNote };
