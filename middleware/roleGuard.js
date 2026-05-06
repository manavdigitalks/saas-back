const roleGuard = (allowedRoles) => {
    return (req, res, next) => {
        const userRole = req.user?.role;
        
        if (!userRole || !allowedRoles.includes(userRole)) {
            return res.status(403).json({ 
                status: "Fail", 
                message: `Access denied. Requires one of these roles: ${allowedRoles.join(', ')}` 
            });
        }
        next();
    };
};

module.exports = roleGuard;
