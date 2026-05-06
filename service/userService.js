const createStaff = async (data, tenantDb) => {
    const { name, email, password } = data;
    const User = tenantDb.model('User');

    const existingUser = await User.findOne({ email });
    if (existingUser) throw new Error("Email already exists in this tenant");

    return await User.create({ name, email, password, role: 'staff' });
};

const getAllUsers = async (tenantDb) => {
    const User = tenantDb.model('User');
    return await User.find().select('-password');
};

module.exports = { createStaff, getAllUsers };
