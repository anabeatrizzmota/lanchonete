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