const mongoose = require("mongoose")

const schema = new mongoose.Schema({
    nomEtudiant : String,
    matricule : {type: Number, unique:true},
    matière: String,
    note: {type: Number, min:0}
})

const mod = mongoose.model("Notes", schema) 

module.exports=mod
