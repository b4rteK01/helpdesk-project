const ticketService = require('../services/ticketService');

exports.getAllTickets = (req, res) => {
    const tickets = ticketService.getAllTickets();
    res.json(tickets);
};

exports.createTicket = (req, res) => {
    const newTicket = ticketService.createTicket(req.body);
    res.status(201).json(newTicket);
};