const pool = require('../db/db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const register = async (req, res) => {
    const {email, password, username} = req.body

    if (!email || !password || !username) {
        return res.status(400).json({
            message: 'Все поля обязательны'
        })
    }

    
    try {
        const hashedPassword = await bcrypt.hash(password, 10)

        const result = await pool.query(
            'INSERT INTO users(email, password, username) VALUES($1, $2, $3) RETURNING id, email, username',
            [email, hashedPassword, username]
        )

        const user = result.rows[0]

        const token = jwt.sign(
            { id: user.id, email: user.email },
            'secret_key',
            { expiresIn: '7d' }
        )

        res.status(201).json({
            user,
            token
        })
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({ message: 'Пользователь уже существует' })
        }

        console.error(error)
        res.status(500).json({
            message: 'ошибка сервера'
        })
    }
}

const login = async (req, res) => {
    const {email, password} = req.body

    if (!email || !password) {
        return res.status(400).json({
            message: 'Все поля обязательны'
        })
    }

    try {
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        )

        const user = result.rows[0]

        if (!user) {
            return res.status(401).json({
                message: "неверный пароль или email"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(401).json({ message: 'неверный email или пароль' })
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            'secret_key',
            { expiresIn: '7d' }
        )

         res.json({
            token
        })

        
    } catch (error) {
        console.error(error)
        res.status(500).json({
            message: 'ошибка сервера'
        })
    }
    
}

module.exports = {
    register,
    login
}