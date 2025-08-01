const express = require ("express")

const chemin = express.Router()

const crud = require ("../controllers/control.js")

chemin.post("/", crud.ajouter)
chemin.get("/", crud.afficher)
chemin.put("/:id", crud.modifier)
chemin.delete("/:id", crud.supprimer)

module.exports = chemin