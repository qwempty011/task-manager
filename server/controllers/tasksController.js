const pool = require("../db/db")

const getTasks = async (req, res) => {
    const userId = req.user.id

    try {
        const result = await pool.query(
            'SELECT * FROM tasks WHERE user_id = $1',
            [userId]
        )

        res.json(result.rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'ошибка сервера' })
    }
}

const getTaskById = async (req, res) => {
    const { id } = req.params
    const userId = req.user.id

    try {
        const result = await pool.query(
            'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
            [id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'задача не найдена' })
        }

        res.json(result.rows[0])
    } catch (error) {
        res.status(500).json({ message: 'ошибка сервера' })
    }
}

const createTask = async (req, res) => {
    const { title, description } = req.body

    const userId = req.user.id

    try {
        const result = await pool.query(
            `INSERT INTO tasks(title, description, user_id)
             VALUES($1, $2, $3)
             RETURNING *`,
            [title, description, userId]
        )

        res.status(201).json(result.rows[0])
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'ошибка сервера' })
    }
}

const updateTask = async (req, res) => {
    const { id } = req.params
    const { title, description } = req.body
    const userId = req.user.id

    try {
        const result = await pool.query(
            `UPDATE tasks
             SET title = $1, description = $2
             WHERE id = $3 AND user_id = $4
             RETURNING *`,
            [title, description, id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'задача не найдена' })
        }

        res.json(result.rows[0])
    } catch (error) {
        res.status(500).json({ message: 'ошибка сервера' })
    }
}

const toggleTaskCompleted = async (req, res) => {
    const { id } = req.params
    const userId = req.user.id

    try {
        const result = await pool.query(
            `UPDATE tasks
             SET completed = NOT completed
             WHERE id = $1 AND user_id = $2
             RETURNING *`,
            [id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'задача не найдена' })
        }

        res.json(result.rows[0])
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'ошибка сервера' })
    }
}

const deleteTask = async (req, res) => {
    const { id } = req.params
    const userId = req.user.id

    try {
        const result = await pool.query(
            'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *',
            [id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'задача не найдена' })
        }

        res.json({ message: 'удалено' })
    } catch (error) {
        res.status(500).json({ message: 'ошибка сервера' })
    }
}

module.exports = {
    getTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask,
    toggleTaskCompleted
}