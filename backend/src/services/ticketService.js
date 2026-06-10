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

const db = require('../config/db');

exports.getAllTickets = async () => {
    const result = await db.query(
        `
        SELECT *
        FROM tickets
        ORDER BY id DESC
        `
    );

    return result.rows;
};

exports.getTicketById = async (id) => {
    const result = await db.query(
        'SELECT * FROM tickets WHERE id = $1',
        [id]
    );

    return result.rows[0];
};