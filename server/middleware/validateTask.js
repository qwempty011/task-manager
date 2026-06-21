const validateTask = (req, res, next) => {
    const {title} = req.body

    if (!title || !title.trim()) {
        return res.status(400).json({
            message:'поле title обязательно'
        })
    }

    next()
}

module.exports = validateTask;