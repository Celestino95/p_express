/*const app = require('./app');

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API PontoExpress rodando na porta ${PORT}`);
}); */

const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// Servir frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Endpoint de teste para o backend
app.get('/api/test', (req, res) => {
  res.json({ message: 'API do PontoExpress funcionando!' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

