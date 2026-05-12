// Importa o mongoose para criar o schema
const mongoose = require('mongoose');

// Define a estrutura (schema) do usuário no banco de dados
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Nome é obrigatório'], // campo obrigatório
    trim: true // remove espaços extras
  },
  email: {
    type: String,
    required: [true, 'E-mail é obrigatório'],
    unique: true, // não permite emails duplicados
    lowercase: true, // salva sempre em minúsculo
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Senha é obrigatória'],
    minlength: 6 // mínimo 6 caracteres
  }
}, { timestamps: true }); // cria automaticamente createdAt e updatedAt

// Exporta o model para ser usado nos controllers
module.exports = mongoose.model('User', userSchema);