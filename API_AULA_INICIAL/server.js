import express from 'express';
import mysql from 'mysql2/promise';
import path from 'path';

const app = express();
const port = 3000;

app.use(express.json());
//Permite que a api entenda requisições no formato JSON

app.get('/', (req, res) => {
    res.send('API funcionando');
})
//Rota de teste para verificar se a API está funcionando

app.listen(port,() => {
    console.log('servidor rodando na porta http://localhost:${port}');
})
//inicializa o servidor na porta definida