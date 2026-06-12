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
        SELECT
            tickets.*,
            COALESCE(
                CASE
                    WHEN users.role = 'deleted' THEN 'deleted_user'
                    ELSE users.username
                END,
                'deleted_user'
            ) AS username
        FROM tickets
        LEFT JOIN users
            ON users.id = tickets.user_id
        ORDER BY tickets.id DESC
        `
    );
    return result.rows;
};

exports.getTicketById = async (id) => {
    const result = await pool.query(
        `
        SELECT
            tickets.*,
            COALESCE(
                CASE
                    WHEN users.role = 'deleted' THEN 'deleted_user'
                    ELSE users.username
                END,
                'deleted_user'
            ) AS username
        FROM tickets
        LEFT JOIN users
            ON users.id = tickets.user_id
        WHERE tickets.id = $1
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

exports.getTicketStats = async () => {
    const result = await pool.query(`
        SELECT
            COUNT(*) AS total,
            COUNT(*) FILTER (WHERE status = 'OPEN') AS open,
            COUNT(*) FILTER (WHERE status = 'PENDING') AS pending,
            COUNT(*) FILTER (WHERE status = 'CLOSED') AS closed,
            COUNT(*) FILTER (WHERE priority = 'CRITICAL') AS critical
        FROM tickets
    `);

    return result.rows[0];
};

exports.updateTicketStatus = async (id, status) => {
    const result = await pool.query(
        `
        UPDATE tickets
        SET status = $1
        WHERE id = $2
        RETURNING *
        `,
        [status, id]
    );

    return result.rows[0];
};
