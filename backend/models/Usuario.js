// 1. Importar Mongoose
const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  departamento: { type: String },
  municipio: { type: String },
  rol: { type: String, default: 'cliente' }
});

module.exports = mongoose.model('Usuario', usuarioSchema);