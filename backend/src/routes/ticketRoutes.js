const express = require('express');
const router = express.Router();

const ticketController = require('../controllers/ticketController');
const validateTicket = require('../middleware/validateTicket');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// GET /tickets/admin
router.get(
    '/admin',
    authMiddleware,
    adminMiddleware,
    (req, res) => {
        res.json({
            message: 'Admin access granted'
        });
    }
);

// GET /tickets
router.get(
    '/',
    authMiddleware,
    ticketController.getAllTickets
);

// POST /tickets
router.post(
    '/',
    authMiddleware,
    validateTicket,
    ticketController.createTicket
);

// GET /tickets/stats
router.get(
    '/stats',
    authMiddleware,
    adminMiddleware,
    ticketController.getTicketStats
);

// PUT /tickets/:id/status
router.put(
    '/:id/status',
    authMiddleware,
    adminMiddleware,
    ticketController.updateTicketStatus
);

// GET /tickets/:id
router.get(
    '/:id',
    authMiddleware,
    ticketController.getTicketById
);

// PUT /tickets/:id
router.put(
    '/:id',
    authMiddleware,
    validateTicket,
    ticketController.updateTicket
);

// DELETE /tickets/:id
router.delete(
    '/:id',
    authMiddleware,
    adminMiddleware,
    ticketController.deleteTicket
);

module.exports = router;