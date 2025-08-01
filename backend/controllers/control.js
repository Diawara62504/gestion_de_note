const mod = require("../models/model")

// ajout

exports.ajouter = async (req, res, next)=>{
    try {
    const ajout = new mod(req.body)
    const result = await ajout.save()
    res.status(200).json({message: 'Note ajouté !'})
    res.json(result)
    } catch (error) {
        next(error)
    }
}


// affichage

exports.afficher = async (req, res, next)=>{
    try {
    const lire = await mod.find()
    res.status(200).json(lire)
    } catch (error) {
        next(error)
    }
}

// modifier

exports.modifier = async (req, res, next)=>{
    try {
    const modif = await mod.findByIdAndUpdate(req.params.id, req.body, {new:true})
        if(!modif) return res.status(404).json({message: "Etudiant introuvable !"})
            res.status(202).json({message: "modification effectué !"})
    } catch (error) {
        next(error)
    }
}

// suppression

exports.supprimer = async (req, res, next)=>{
    try {
    const sup = await mod.findByIdAndDelete(req.params.id)
        if(!sup) return res.status(404).json({message: "Introuvable !"}) 
            res.status(200).json({message: "suppression effectuée !"})
    } catch (error) {
        next(error)
    }
}
