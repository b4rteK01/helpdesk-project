const pool = require('../config/db');

exports.createTicket = async (data, userId) => {
    const result = await pool.query(
        `
        INSERT INTO tickets (
            title,
            description,
            user_id,
            priority
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *
        `,
        [
            data.title,
            data.description,
            userId,
            data.priority || 'LOW'
        ]
    );

    return result.rows[0];
};

exports.getAllTickets = async () => {
    const result = await pool.query(
        `
        SELECT *
        FROM tickets
        ORDER BY id DESC
        `
    );
    return result.rows;
};

exports.getTicketById = async (id) => {
    const result = await pool.query(
        `
        SELECT *
        FROM tickets
        WHERE id = $1
        `,
        [id]
    );
    return result.rows[0];
};

exports.updateTicket = async (id, data) => {
    const result = await pool.query(
        `
        UPDATE tickets
        SET
            title = $1,
            description = $2,
            priority = $3
        WHERE id = $4
        RETURNING *
        `,
        [
            data.title,
            data.description,
            data.priority,
            id
        ]
    );

    return result.rows[0];
};

exports.deleteTicket = async (id) => {
    const result = await pool.query(
        `
        DELETE FROM tickets
        WHERE id = $1
        RETURNING *
        `,
        [id]
    );
    return result.rows[0];
};