const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

exports.deleteMe = async (req, res) => {
    try {
        const userId = req.user.id;

        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                error: 'Hasło jest wymagane'
            });
        }

        const current = await pool.query(
            'SELECT id, role FROM users WHERE id = $1',
            [userId]
        );

        const user = current.rows[0];
        if (!user) {
            return res.status(404).json({
                error: 'Nie znaleziono użytkownika'
            });
        }

        if (user.role === 'admin') {
            return res.status(403).json({
                error: 'Admin account deletion is disabled'
            });
        }

        const deletedUsername = `deleted_user_${userId}`;
        const deletedPassword = await bcrypt.hash(
            crypto.randomBytes(32).toString('hex'),
            10
        );

        const result = await pool.query(
            `
            SELECT password
            FROM users
            WHERE id = $1
            `,
            [userId]
        );

        const passwordData = result.rows[0];

        const isMatch = await bcrypt.compare(
            password,
            passwordData.password
        );

        if (!isMatch) {
            return res.status(400).json({
                error: 'Niepoprawne dane wejściowe.'
            });
        }

        await pool.query(
            `
            UPDATE users
            SET
                username = $1,
                password = $2,
                role = 'deleted'
            WHERE id = $3
            `,
            [deletedUsername, deletedPassword, userId]
        );

        res.json({
            message: 'Account deleted'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Server error'
        });
    }
};


exports.changePassword = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            currentPassword,
            newPassword
        } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                error: 'Niepoprawne dane'
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                error: 'Hasło jest zbyt krótkie'
            });
        }

        const result = await pool.query(
            `
            SELECT password
            FROM users
            WHERE id = $1
            `,
            [userId]
        );

        const user = result.rows[0];

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                error: 'Niepoprawne dane wejściowe.'
            });
        }

        const hashedPassword =
            await bcrypt.hash(newPassword, 10);

        await pool.query(
            `
            UPDATE users
            SET password = $1
            WHERE id = $2
            `,
            [hashedPassword, userId]
        );

        res.json({
            message: 'Hasło zostało zmienione'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Błąd serwera'
        });
    }
};