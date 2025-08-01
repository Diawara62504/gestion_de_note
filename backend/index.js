require("dotenv").config()

const app = require("./app")
const connect = require("./db/baseDonne")
const port = process.env.PORT || 5000

connect()
app.listen(port, ()=>{
    console.log(`Démarrage sur le port ${port} avec http://localhost:${port}`)
    // process.exit()
})