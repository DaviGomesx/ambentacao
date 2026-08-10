import express from 'express';
import mysql from 'mysql2/promise';
import path from 'path';
 
const app = express();
const port = 3000;
 
app.use(express.json()); //permite que a API entenda requisições no formato JSON
 
//Rota para testar se a API está funcionando
app.get('/', (req, res) => {
    res.send('API funcionando!');
});
 
app.listen(port, () => {
    console.log(`Servidor rodando na porta http://localhost:${port}`);
});
 
app.get('/usuarios', (req, res) => {
    const usuarios = [
        { id: 1, nome: 'João',},
        { id: 2, nome: 'Maria',},
        { id: 3, nome: 'José',},
    ];
    res.json(usuarios);
});

app.get('/eletronicos', (req, res) =>{
    const eletronicos =[
        {id: 1, nome: 'iphone'},
        {id: 2, nome: 'notebook'},
        {id: 3, nome: 'tablet'}
    ];
    res.json(eletronicos);
});

app.post('/usuarios', (req, res) =>{
    const novoUsuarios = req. body;
    res.status(201).json({//o ponto é o que espera a resposta, ent req é requirimento e res é resposta, da mesma forma ali, requisitamos.
        mensagem: 'Usário criado com sucesso',
        dados: novoUsuarios
    });
});