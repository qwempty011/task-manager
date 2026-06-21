const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    const header = req.headers.authorization

    if (!header) {
        return res.status(401).json({ message: 'нет токена' })
    }

    const token = header.split(' ')[1]

    try {
        const decoded = jwt.verify(token, 'secret_key')

        req.user = decoded

        next()

    } catch (error) {
        return res.status(401).json({ message: 'невалидный токен' })
    }
}

module.exports = authMiddleware