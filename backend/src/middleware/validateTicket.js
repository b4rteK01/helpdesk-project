module.exports = (req, res, next) => {
    const { title, description } = req.body;

    //czy istanieje
    if (!title || !description) {
        return res.status(400).json({
            error: "Title and description are required"
        });
    }

    //jaki typ
    if (typeof title !== 'string' || typeof description !== 'string') {
        return res.status(400).json({
            error: "Title and description are required"
        });
    }
    next()
}