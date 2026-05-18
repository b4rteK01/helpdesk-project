const express = require('express');
const router = express.Router();

const ticketController = require('../controllers/ticketController');
const validateTicket = require('../middleware/validateTicket');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

//GET /tickets/admin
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

//GET /tickets
router.get(
    '/', 
    authMiddleware, 
    ticketController.getAllTickets
);

//POST /tickets
router.post(
    '/',
    authMiddleware, 
    validateTicket, 
    ticketController.createTicket
);

//PUT /tickets
router.get(
    '/:id', validateTicket, 
    ticketController.createTicket
);

module.exports = router;
