const ticketService = require('../services/ticketService');

exports.getAllTickets = (req, res) => {
    const tickets = ticketService.getAllTickets();
    res.json(tickets);
};

exports.createTicket = async (req, res) => {
    const newTicket = await ticketService.createTicket(
        req.body,
        req.user.id
    );
    res.status(201).json(newTicket);
};