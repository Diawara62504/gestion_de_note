const express = require("express")
const chemin = require("./routes/rout")
const log = require("./middlewares/miglogger")
const error = require("./middlewares/miderror")

const app = express()

app.use(express.json())
app.use(log)

app.use("/note", chemin)

app.use(error)

module.exports = app

