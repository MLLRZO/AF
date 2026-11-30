const Movimentacao = require('../models/Movimentacao');

exports.listar = async (req, res) => {
  try {
    const filtro = {};
    if (req.query.tipo) filtro.tipo = req.query.tipo;
    if (req.query.categoria) filtro.categoria = req.query.categoria;
    const movimentacoes = await Movimentacao.find(filtro).sort({ data: -1, createdAt: -1 });
    res.json(movimentacoes);
  } catch (erro) {
    res.status(500).json({ erro: 'Não foi possível listar as movimentações.' });
  }
};

exports.buscarPorId = async (req, res) => {
  try {
    const movimentacao = await Movimentacao.findById(req.params.id);
    if (!movimentacao) return res.status(404).json({ erro: 'Movimentação não encontrada.' });
    res.json(movimentacao);
  } catch (erro) {
    res.status(400).json({ erro: 'ID inválido.' });
  }
};

exports.criar = async (req, res) => {
  try {
    const { descricao, tipo, categoria, valor, data } = req.body;
    const novaMovimentacao = await Movimentacao.create({ descricao, tipo, categoria, valor, data });
    res.status(201).json(novaMovimentacao);
  } catch (erro) {
    res.status(400).json({ erro: erro.message || 'Dados inválidos.' });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const movimentacao = await Movimentacao.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!movimentacao) return res.status(404).json({ erro: 'Movimentação não encontrada.' });
    res.json(movimentacao);
  } catch (erro) {
    res.status(400).json({ erro: erro.message || 'Não foi possível atualizar.' });
  }
};

exports.excluir = async (req, res) => {
  try {
    const movimentacao = await Movimentacao.findByIdAndDelete(req.params.id);
    if (!movimentacao) return res.status(404).json({ erro: 'Movimentação não encontrada.' });
    res.json({ mensagem: 'Movimentação excluída com sucesso.' });
  } catch (erro) {
    res.status(400).json({ erro: 'ID inválido.' });
  }
};
