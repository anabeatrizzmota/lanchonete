// Carrega as variáveis de ambiente do arquivo .env
require('dotenv').config();
 
// Importa a biblioteca responsável pela conexão com MySQL
const mysql = require('mysql2');
 
// Cria um conjunto de conexões com o banco de dados
const pool = mysql.createPool({
    host: process.env.DB_HOST,      
    user: process.env.DB_USER,      
    database: process.env.DB_NAME,  
    port: process.env.DB_PORT      
});
 
// Testa a conexão com o banco de dados
pool.getConnection((err, connection) => {
 
    // Verifica se ocorreu algum erro na conexão
    if (err) {
        console.error('Deu ruim ao conectar MySQL:', err.message);
        return;
    }
 
    // Exibe mensagem quando a conexão é realizada
    console.log(' MySQL conectado Top:');
 
    // Libera a conexão para ser reutilizada
    connection.release();
});
 
 
module.exports = pool.promise();