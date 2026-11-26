import dotenv from 'dotenv';
dotenv.config();

import db from  './src/database/database.js'

import {loggerMiddleware}  from './src/middleware/index.js';
import express, { json, urlencoded} from 'express';

const app = express();
const port = 3000; 
// Middleware to formatar o body para JSON
app.use(express.json());
//Para formatar os dados do formulário (x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));
// Middleware para logging
app.use(loggerMiddleware)

app.get('/', function (req,res){

db('usuarios').select("*")
 .then((usuarios)=>{

     res.status(200).json({
         "status": "OK",
         "codigo": 200,
         "mensagem":`Lista de usuários`
 
});

})
 .catch

 console.log('Erro ao consultar os usários')
  res.status(500).json({
         "status": "Erro",
         "codigo": 500,
         "mensagem":"Erro ao consultar usuários"
 
    })
})



app.post('/produtos',(req,res) => {
    let id = req.body.id;
    let produto = req.body;
      


    res.status(200).json({
        "status": "Alterado",
        "codigo": 200,
        "mensagem":`O produto ${id} foi removido`
    })
})

app.put ('/produtos/:id',(req,res) => {
    let id = req.params.id
    const produto = req.body;
    res.send(` O produto ${id} foi alterado! Nome: ${produto.nome}, valor: ${produto.preco}`)
})

app.delete('/produtos/:id',(req,res) => {
    let id = req.params.id
    res.send(`O produto ${id} foi deletado!`)
})

app.get('/usuarios', (req,res) => {
     res.status(200).json({
         "status": "OK",
         "codigo": 200,
         "mensagem":`Lista de usuários`
     })
})


app.listen(port, function(){
    console.log('Servidor rodando na porta' + port)
})