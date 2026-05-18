let tickets = [];

exports.getAllTickets = () =>{
    return tickets;
};

exports.createTicket = (data) => {
    const ticket = {
        id: Date.now(),
        title: data.title,
        description: data.description,
        status: 'open'
    };
    tickets.push(ticket);
    return ticket;
};