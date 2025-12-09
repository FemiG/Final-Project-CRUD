const User = require('../models/user.js');

async function isAdmin(req, res, next) {
    if (!req.session || !req.session.userId) {
        return res.redirect('/auth/login');
    }

    try {
        const user = await User.findById(req.session.userId);

        if (!user) {
            return res.redirect('/auth/login');
        }

        if (user.role !== 'admin') {
            return res.status(403).json({ error: 'Access denied. Admin only.' });
        }

        next();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = isAdmin;
