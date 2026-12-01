require('dotenv').config();

const express = require('express');

const cors = require('cors');

const produtosRoutes = require('./routes/produtoRoutes.js')

const app = express()

app.use(cors());

app.use(express.json());

app.use(express.static('public'));

app.use('/api/produtos',require('./routes/produtoRoutes') );


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})