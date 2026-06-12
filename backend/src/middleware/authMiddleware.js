const jwt = require('jsonwebtoken');
const pool = require('../config/db');

module.exports = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({
            error: 'Access denied'
        });
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, 'supersecretkey');

        const result = await pool.query(
            'SELECT id, username, role FROM users WHERE id = $1',
            [decoded.id]
        );

        const currentUser = result.rows[0];
        if (!currentUser || currentUser.role === 'deleted') {
            return res.status(401).json({
                error: 'Invalid token'
            });
        }

        req.user = currentUser;
        next();
    } catch (error) {
        return res.status(401).json({
            error: 'Invalid token'
        });
    }
};
