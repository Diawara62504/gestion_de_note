function log(req, res, next){
    console.log("chargement de logger")
    console.log(`Requête effectuée ${new Date().toString()}\n, ${req.url}, ${req.method}`)
    next()
}


module.exports = log