// require ("dotenv").config()

const mongoose = require ("mongoose")
const connect = async ()=>{
    try {
    await mongoose.connect(process.env.URL_DB)
    console.log("Connecté !")
} catch (error) {
    console.log("Echec de connexion !")
    process.exit(1)
}
}

module.exports=connect