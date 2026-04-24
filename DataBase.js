const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, '..', 'DataBase.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("ERRO AO ABRIR O ARQUIVO .DB:", err.message);
    } else {
        console.log("Arquivo DataBase.db acessado com sucesso!");
    }
});

db.serialize(() => {
    
    db.run(`CREATE TABLE IF NOT EXISTS Produtora (
        nome TEXT PRIMARY KEY AUTOINCREMENT,
        cnpj TEXT NOT NULL 14 CHAR,
        website TEXT
    )`, (err) => {
        if (err) console.error("Erro na tabela Produtora: ", err.message);
        else console.log("Tabela Produtora pronta.");
    });

    db.run(`CREATE TABLE IF NOT EXISTS Jogos (
        titulo TEXT PRIMARY KEY AUTOINCREMENT,
        preco REAL NOT NULL,
        FOREIGN KEY (id_produtora) REFERENCES produtora (id) NOT NULL
    )`, (err) => {
        if (err) console.error("Erro na tabela Jogos: ", err.message);
        else console.log("Tabela Jogos pronta.");
    });

    db.run(`CREATE TABLE IF NOT EXISTS Usuarios (
        nome TEXT PRIMARY KEY AUTOINCREMENT,
        cpf TEXT NOT NULL 11 CHAR,
        email TEXT NOT NULL
    )`, (err) => {
        if (err) console.error("Erro na tabela Usuarios: ", err.message);
        else console.log("Tabela Usuarios pronta.");
    });

    db.run(`CREATE TABLE IF NOT EXISTS Biblioteca(
        FOREIGN KEY (id_isiario) REFERENCES Usuarios (id) NOT NULL
        FOREIGN KEY (id_jogo) REFERENCES Jogo (id) NOT NULL
        horas_jogadas INTEGER NOT NULL
        )`, (err) => {
            if (err) console.error("Erro na tabela Biblioteca: ", err.message);
            else console.log("Tabela Biblioteca pronta.");
        });
});

module.exports = db;