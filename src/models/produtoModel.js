const pool = require('../config/db');

async function getAll() {

    const [rows] = await pool.query(
        'SELECT * FROM produtos'
    );

    return rows;
}

async function create(produto) {

    const { nome, preco, qtd, categoria } = produto;

    const [result] = await pool.query(
        `INSERT INTO produtos (nome, preco, qtd, categoria) VALUES (?, ?, ?, ?)`,
        [produto.nome, produto.preco, produto.qtd, produto.categoria]
    );

    return result;
}

async function update(id, produto) {

    const { nome, preco, qtd, categoria } = produto;

    const [result] = await pool.query(
        `UPDATE produtos SET nome = ?, preco = ?, qtd = ?,categoria = ?WHERE id = ?`,
        [produto.nome, produto.preco, produto.qtd, produto.categoria, id]
    );

    return result;
}

async function remove(id) {

    const [result] = await pool.query(
        'DELETE FROM produtos WHERE id = ?',
        [id]
    );

    return result;
}

module.exports = {
    getAll,
    create,
    update,
    remove
};
