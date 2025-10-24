import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import discoRoutes from './routes/DiscoRoutes';
import path from 'path';

// Carrega variáveis de ambiente
dotenv.config();

// Conexão com o MongoDB
const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
  console.error('MONGO_URI não definida no arquivo .env');
  process.exit(1);
}

mongoose.connect(mongoUri)
  .then(() => console.log('Conectado ao MongoDB com sucesso!'))
  .catch((err) => console.error('Erro ao conectar ao MongoDB:', err));

// Inicializa o app Express
const app = express();
const PORT = 3000;

// Middlewares
app.use(cors()); 
app.use(express.json()); 


app.use('/api', discoRoutes);

// ----- Servindo o Frontend -----

const publicPath = path.join(__dirname, '..', 'public');
app.use(express.static(publicPath));


// Rota "catch-all" para o frontend
// Ela lida com qualquer rota que não seja /api e não seja um arquivo estático
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});


// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});