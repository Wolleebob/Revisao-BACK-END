const express = require('express')
const app = express()
const port = 3000
app.use(express.json())
const fs = require('fs')

app.get ("/musicas", (req, res)=>{
    try{
        const musica = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
        res.status(200).json(musica) 
    } catch(error){
        res.status(500).json({resposta: error.message})
    }
})

app.get('/musicas/:id', (req, res) => {
    const { id } = req.params; // Captura o valor do parâmetro
    const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
    const musica = bd.find((musica)=> musica.id == id)
    if (musica){
        console.log("A música foi encontrada!");
        res.status(200).json(musica);
    } else{
        res.status(404).json({erro: "A música não foi encontrada!"})
    }
});

app.post("/musicas", (req,res) => {
    const musica = req.body
    if (!musica || Object.keys(musica).lemy5th === 0) {
        res.status(400).json({resposta: "Body não preenchido"})
    } else {
        try {
            const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
            bd.push(musica)
            fs.writeFileSync('bd.json', JSON.stringify(bd), 'utf8')
            res.status(201).json({resposta: "Música cadastrada com sucesso!"})
        } catch(error) {
            res.status(500).json({resposta: error.message})
        }
    }    
})

app.delete("/musicas/:id" , (req, res) =>{
    const id = req.params.id
    try{
        const musica = JSON.parse(fs.readFileSync("bd.json", "utf8"))
        const indice_musica = musica.findIndex(
            (musica) => musica.id == id
        )
        if (indice_musica == -1){
            return res.status(404).json(
                {resposta: "A música não existe no banco de dados!"}
            )
        }
        musica.splice(indice_musica, 1)
        fs.writeFileSync("bd.json", JSON.stringify(musica), "utf8")
        res.status(200).json({resposta:"A música foi deletada do banco de dados!"})
    } catch(error){
        res.status(500).json({resposta: error.message})
    }
})

app.get('/musicas/estilo/:estilo', (req, res) => {
    const { estilo } = req.params; // Captura o valor do parâmetro
    const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
    const musica = bd.filter((musica)=> musica.estilo == estilo)
    if (musica){
        console.log("A música foi encontrada!");
        res.status(200).json(musica);
    } else{
        res.status(404).json({erro: "A música não foi encontrada!"})
    }
});

app.listen(port, ()=>{
    console.log("API rodando na porta " + port)
})