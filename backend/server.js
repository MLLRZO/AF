require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const movimentacaoRoutes = require('./src/routes/movimentacaoRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API do Gestor Financeiro Pessoal funcionando!' });
});

app.use('/api/movimentacoes', movimentacaoRoutes);

app.use((req, res) => res.status(404).json({ erro: 'Rota não encontrada.' }));

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Defina MONGODB_URI no arquivo .env');
  process.exit(1);
}

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Conectado ao MongoDB.');
    app.listen(PORT, () => console.log(`Servidor iniciado na porta ${PORT}.`));
  })
  .catch((erro) => {
    console.error('Erro ao conectar ao MongoDB:', erro.message);
    process.exit(1);
  });
