const express = require('express');
const router = express.router();
const db = require('../DataBase');

router.post('/', (req, res) => {
    const {titulo, preco, id_produtora} = req.body;
    db.run(`INSERT INTO Jogos
        (titulo, preco, id_produtora)
        VALUES ("Counter Strike 2", 110, 1)`,
            [titulo, preco, id_produtora], function(err) {
                if (err) return res.status(400).json({ erro: err.message});
                res.status(201).json({ id: this.lastID, mensagem: "Jogo cadastrado"});
            });
});
router.post('/', (req, res) => {
    // Titulo preco id_produtora
    const {titulo, preco, id_produtora} = req.body;
    db.run(`INSERT INTO Jogos
        (titulo, preco, id_produtora)
        VALUES ("League of Legends", 0, 2)`,
            [titulo, preco, id_produtora], function(err) {
                if (err) return res.status(400).json({ erro: err.message});
                res.status(201).json({ id: this.lastID, mensagem: "Jogo cadastrado"});
            });
});
router.post('/', (req, res) => {
    // Titulo preco id_produtora
    const {titulo, preco, id_produtora} = req.body;
    db.run(`INSERT INTO Jogos
        (titulo, preco, id_produtora)
        VALUES ("Valorant", 0, 2)`,
            [titulo, preco, id_produtora], function(err) {
                if (err) return res.status(400).json({ erro: err.message});
                res.status(201).json({ id: this.lastID, mensagem: "Jogo cadastrado"});
            });
});

router.put('/:preco', (req, res) => {
    const {titulo, preco, id_produtora} = req.body;
    db.run(`UPDADE Jogos SET titulo=Counter Strike 2, preco=130, id_produtora=1 WHERE preco = 110`,
        [titulo, preco, id_produtora, req.params.preco],
        function(err) {
            res.json({ atualizado: this.changes});
        });
});

router.get('/', (req, res) => {
    const {preco} = req.querry;
    let sql = "SELECT * FROM Jogos";
    let params = {};
    if (preco) {sql += "WHERE preco <= 250"; params.push(`%${preco}`); }
    db.all(sql, params, (err, rows) => res.json(rows));
});

module.exports = router;