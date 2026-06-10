module.exports = (req, res, next) => {
    const {
        title,
        description,
        priority
    } = req.body;

    if (!title || !description) {
        return res.status(400).json({
            error: 'Title and description are required'
        });
    }

    if (
        typeof title !== 'string' ||
        typeof description !== 'string'
    ) {
        return res.status(400).json({
            error: 'Invalid data type'
        });
    }

    if (
        title.trim().length < 3 ||
        description.trim().length < 5
    ) {
        return res.status(400).json({
            error: 'Title or description too short'
        });
    }

    if (priority) {
        const allowedPriorities = [
            'LOW',
            'MEDIUM',
            'HIGH',
            'CRITICAL'
        ];

        if (!allowedPriorities.includes(priority)) {
            return res.status(400).json({
                error: 'Invalid priority'
            });
        }
    }

    next();
};