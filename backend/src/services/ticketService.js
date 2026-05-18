const pool = require('../config/db');

exports.createTicket = async (data, userId) => {
    const result = await pool.query(
        `
        INSERT INTO tickets (
        title,
        description,
        user_id
        )
        VALUES ($1, $2, $3)
        RETURNING *
        `,
        [
            data.title,
            data.description,
            userId
        ]
    );
    return result.rows[0];

};