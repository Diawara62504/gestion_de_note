function error(err, req, res, next){
    console.log(`Erreur détectée ${err}`)
    res.status(404).json({message: "Erreur !"})
    next()
}

module.exports = error