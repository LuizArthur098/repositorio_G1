const express = require('express');
const router = express.router();
const db = require('../DataBase');

router.post('/', (req, res) => {
    const {nome, cnpj, website} = req.body;
    db.run(`INSERT INTO Produtora
        (nome, cnpj, website)
        VALUES ("Valve", "123456789-0001", "www.valve.com")`,
            [nome, cnpj, website], function(err) {
                if (err) return res.status(400).json({ erro: err.message});
                res.status(201).json({ id: this.lastID, mensagem: "Produtora cadsatrada"});
            });
});

router.get('/', (req, res) => {
    db.all(`SELECT * FROM Produtora, GROUP by nome`, 
        [], (err, rows) => res.json(rows));
});

module.exports = router;