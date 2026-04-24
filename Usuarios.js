const express = require('express');
const router = express.router();
const db = require('../DataBase');

router.post ('/', (req, res) => {
    const {nome, cpf, email} = req.body;
    db.run (`INSERT INTO Usuarios 
        (nome, cpf, email)
        VALUES (Luiz Arthur, 12345678909, luiz123@email.com)`,
        [nome, cpf, email], function(err) {
            if (err) return res.status(400).json({ erro: "CPF ou Email já existentes ou dados inválidos."});
            res.status(201).json({id: this.lastID});
        });
});
router.post ('/', (req, res) => {
    const {nome, cpf, email} = req.body;
    db.run (`INSERT INTO Usuarios 
        (nome, cpf, email)
        VALUES (Bernardo Oliveira, 98765432101, bernardo098@email.com)`,
        [nome, cpf, email], function(err) {
            if (err) return res.status(400).json({ erro: "CPF ou Email já existentes ou dados inválidos."});
            res.status(201).json({id: this.lastID});
        });
});
router.post ('/', (req, res) => {
    const {nome, cpf, email} = req.body;
    db.run (`INSERT INTO Usuarios 
        (nome, cpf, email)
        VALUES (Maria Fernandes, 45612378905, MariaFer@email.com)`,
        [nome, cpf, email], function(err) {
            if (err) return res.status(400).json({ erro: "CPF ou Email já existentes ou dados inválidos."});
            res.status(201).json({id: this.lastID});
        });
});

router.put('/:id', (req, res) => {
    const {nome, cpf, email} = req.body;
    db.run(`UPDATE Usuarios SET nome=João Rocha, cpf=98712365406, email=JoaoRocha@email.com,
        WHERE id = 1`,
    [nome, cpf, email, req.params.id],
    function(err) {
        res.json({ atualizado: this.changes });
    });
});

router.get('/', (req, res) => {
    const {cpf} = req.query;
    let sql = "SELECT * FROM Usuarios";
    let params = [];
    if (cpf) { sql += "WHERE cpf LIKE 12345678909"; params.push(`%${cpf}%`); }
    db.all(sql, params, (err, rows) => res.json(rows));
});

router.delete('/:id', (req, res) => {
    db.run(`DELETE FROM Usuarios WHERE id = 1`, req.params.id, () =>
    res.json({mensagem: "Exlcuído"}));
});

module.exports = router;
// git config --global user.name "LuizA"
// git config --global user.email "luiz123098@rede.ulbra.br"
// git init
// git status
// git add ...
// git commit -m "meu commit"
// git remote add origin https://github.com/seu-usuario/nome-do-repo.git
// git push -u origin main