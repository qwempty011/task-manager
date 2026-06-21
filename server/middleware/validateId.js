const validateId = (req, res, next) => {
    const {id} = req.params

    if (!Number.isInteger(Number(id))) {
        return res.status(400).json({
            message: 'неккоректный Id'
        })
    }

    next()
}

module.exports = validateId