const ticketService = require('../services/ticketService');

exports.getAllTickets = async (req, res) => {
    try {
        const tickets =
            await ticketService.getAllTickets();

        res.json(tickets);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};

exports.createTicket = async (req, res) => {
    const newTicket = await ticketService.createTicket(
        req.body,
        req.user.id
    );
    res.status(201).json(newTicket);
};

exports.getTicketById = async (req, res) => {
    try {
        const ticket = await ticketService.getTicketById(
            req.params.id
        );

        if (!ticket) {
            return res.status(404).json({
                message: 'Ticket not found'
            });
        }

        res.json(ticket);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};

exports.updateTicket = async (req, res) => {
    try {
        const ticket = await ticketService.getTicketById(
            req.params.id
        );

        if (!ticket) {
            return res.status(404).json({
                message: 'Ticket not found'
            });
        }

        if (
            req.user.role !== 'admin' &&
            String(ticket.user_id) !== String(req.user.id)
        ) {
            return res.status(403).json({
                message: 'Access denied'
            });
        }

        const updatedTicket =
            await ticketService.updateTicket(
                req.params.id,
                req.body
            );

        res.json(updatedTicket);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};

exports.deleteTicket = async (req, res) => {
    try {
        const ticket = await ticketService.getTicketById(
            req.params.id
        );

        if (!ticket) {
            return res.status(404).json({
                message: 'Ticket not found'
            });
        }

        if (
            req.user.role !== 'admin' &&
            String(ticket.user_id) !== String(req.user.id)
        ) {
            return res.status(403).json({
                message: 'Access denied'
            });
        }

        await ticketService.deleteTicket(
            req.params.id
        );

        res.json({
            message: 'Ticket deleted'
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};

exports.getTicketStats = async (req, res) => {
    try {
        const stats = await ticketService.getTicketStats();
        res.json(stats);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};

exports.updateTicketStatus = async (req, res) => {
    try {
        const allowedStatuses = [
            'OPEN',
            'PENDING',
            'CLOSED'
        ];

        if (!allowedStatuses.includes(req.body.status)) {
            return res.status(400).json({
                message: 'Invalid status'
            });
        }

        const ticket =
            await ticketService.updateTicketStatus(
                req.params.id,
                req.body.status
            );

        if (!ticket) {
            return res.status(404).json({
                message: 'Ticket not found'
            });
        }
        res.json(ticket);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};