const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const generateToken = require('../utils/generateToken');

exports.login = async (req, res) => {
    const { username, password } = req.body;

    const result = await pool.query(
        'SELECT * FROM users WHERE username = $1', //'$1' to placeholder SQL do zapobiegania SQL Injection
        [username]
    );

    const user = result.rows[0];
    if (!user) {
        return res.status(401).json({
            error: 'Invalid credentials'
        });
    }
    
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
        return res.status(401).json({
            error: 'Invalid credentials'
        });
    }

    const token = generateToken(user);

    res.json({ token });
};