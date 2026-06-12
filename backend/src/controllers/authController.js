const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

const USERNAME_PATTERN = /^[a-zA-Z0-9._-]{3,64}$/;

function normalizeUsername(username) {
    return typeof username === 'string' ? username.trim() : '';
}

function validateLoginInput(username, password) {
    const trimmedUsername = normalizeUsername(username);
    const trimmedPassword = typeof password === 'string' ? password : '';

    if (!trimmedUsername || !trimmedPassword) {
        return 'Niepoprawne dane logowania';
    }

    if (!USERNAME_PATTERN.test(trimmedUsername)) {
        return 'Niepoprawne dane logowania';
    }

    return null;
}

function validateRegisterInput(username, password) {
    const trimmedUsername = normalizeUsername(username);
    const trimmedPassword = typeof password === 'string' ? password : '';

    if (!trimmedUsername || !trimmedPassword) {
        return 'Nazwa użytkownika i hasło są wymagane';
    }

    if (!USERNAME_PATTERN.test(trimmedUsername)) {
        return 'Nieprawidłowa nazwa użytkownika';
    }

    if (trimmedUsername.toLowerCase().startsWith('deleted_user')) {
        return 'Nieprawidłowa nazwa użytkownika';
    }

    if (trimmedPassword.length < 6) {
        return 'Hasło jest zbyt krótkie';
    }

    return null;
}

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const validationError = validateLoginInput(username, password);
        if (validationError) {
            return res.status(400).json({
                error: validationError
            });
        }

        const trimmedUsername = normalizeUsername(username);

        const result = await pool.query(
            'SELECT id, username, password, role FROM users WHERE username = $1',
            [trimmedUsername]
        );

        const user = result.rows[0];
        if (!user || user.role === 'deleted') {
            return res.status(401).json({
                error: 'Niepoprawny login lub hasło'
            });
        }

        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                error: 'Niepoprawny login lub hasło'
            });
        }

        const token = generateToken(user);

        res.json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Wystąpił błąd serwera'
        });
    }
};

exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;

        const validationError = validateRegisterInput(username, password);
        if (validationError) {
            return res.status(400).json({
                error: validationError
            });
        }

        const trimmedUsername = normalizeUsername(username);

        const existing = await pool.query(
            'SELECT id FROM users WHERE username = $1',
            [trimmedUsername]
        );

        if (existing.rows.length > 0) {
            return res.status(409).json({
                error: 'Nazwa użytkownika jest już zajęta'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            `
            INSERT INTO users (
                username,
                password,
                role
            )
            VALUES ($1, $2, $3)
            RETURNING id, username, role
            `,
            [trimmedUsername, hashedPassword, 'user']
        );

        const token = generateToken(result.rows[0]);

        res.status(201).json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Wystąpił błąd serwera'
        });
    }
};
