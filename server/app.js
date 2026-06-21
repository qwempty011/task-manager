const express = require('express')
const cors = require('cors')
const pool = require("./db/db")

const tasksRouter = require('./routes/tasksRoutes')
const usersRouter = require('./routes/usersRoutes')

const app = express()

app.use(cors({
  origin: '*'
}))

app.use(express.json())

app.use("/tasks", tasksRouter)
app.use("/users", usersRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`)
})