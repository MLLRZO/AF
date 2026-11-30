const mongoose = require('mongoose');

const movimentacaoSchema = new mongoose.Schema({
  descricao: { type: String, required: true, trim: true },
  tipo: { type: String, required: true, enum: ['receita', 'despesa'] },
  categoria: { type: String, required: true, trim: true },
  valor: { type: Number, required: true, min: 0.01 },
  data: { type: Date, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Movimentacao', movimentacaoSchema);
