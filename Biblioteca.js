const express = require('express');
const router = express.router();
const db = require('../DataBase')

//id_usuario, id_jogo, horas_jogadas
router.post('/', (req, res) => {
    const {id_usuario, id_jogo, horas_jogadas} = req.body;
    db.run(`INSERT INTO Biblioteca 
        (id_usuario, id_jogo, horas_jogadas)
        VALUES(1, 1, 24)`,
            [id_usuario, id_jogo, horas_jogadas], function(err) {
                if (err) return res.status(400).json({ erro: err.message});
                res.status(201).json({ id: this.lastID, mensagem: "Jogo associado ao usuário com horas jogadas"});
            });
});

router.put('/:id', (req, res) => {
    const {id_usuario, id_jogo, horas_jogadas} = req.body;
    db.run(`UPDADE Biblioteca SET id_usuario=1, id_jogo=1, horas_jogadas=34 WHERE id = 1`,
            [id_usuario, id_jogo, horas_jogadas, req.params.id],
            function(err) {
                res.json({ Atualizado: this.changes});
            });
});

router.get('/', (req, res) => {
    const {id_usuario} = req.query;
    let sql = "SELECT * FROM Biblioteca";
    let params = [];
    if (id_usuario) { sql += "WHERE horas_jogadas1 >= horas_jogadas"; params.push(`%${id_usuario}%`); }
    db.all(sql, params, (err, rows) => res.json(rows));
});


module.exports = router;