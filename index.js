const express = require('express');
const app = express();

const ProdutoraRoutes = require('./Produtora');
const JogosRoutes = require('./Jogos');
const UsuariosRoutes = require('./Usuarios');
const BibliotecaRoutes = require('./Biblioteca');

app.use(express.json());

app.use('/Produtoras', ProdutoraRoutes);
app.use('/Jogos', JogosRoutes);
app.use('/Usuarios', UsuariosRoutes);
app.use('/Biblioteca', BibliotecaRoutes);

app.get('/', (req, res) => {
    res.status(200).send('Servidor Funcionando!');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Sistema da biblioteca funcionando em http://localhost:${PORT}`);
});