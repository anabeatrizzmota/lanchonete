const express = require('express');
const pool = require('./src/config/db');

const app = express();

app.get('/teste', async (req, res) => {
    try {

        await pool.query('SELECT 1');

        res.json({
            status: 'Banco conectado'
        });

    } catch (error) {

        res.status(500).json({
            status: 'Erro na conexão',
            error: error.message
        });

    }
    
});

app.listen(3000, () => {
    console.log('Servidor iniciado na porta 3000');
});

const produtoModel = require('./src/models/produtoModel');


async function teste() {

    const resultado = await produtoModel.update(1, {
        nome: 'Coca-cola',
        preco: 6.50,
        qtd: 20,
        categoria: 'energetico'
    });

    console.log(resultado);

}

teste();
