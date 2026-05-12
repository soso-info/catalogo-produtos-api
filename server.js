require('dotenv').config();

console.log('Iniciando servidor...');
console.log('URI:', process.env.MONGODB_URI);

const app = require('./src/app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});