const Produto = require('../modelo');

/**
 * Repositório de Produtos — MongoDB
 * Responsável pelo acesso direto ao banco de dados.
 */

async function buscarTodos({ pagina = 1, limite = 10, busca = '', categoria = '' }) {
  const filtro = {};

  if (busca) {
    filtro.$text = { $search: busca };
  }

  if (categoria) {
    filtro.categoria = { $regex: categoria, $options: 'i' };
  }

  const skip = (Number(pagina) - 1) * Number(limite);

  const [produtos, total] = await Promise.all([
    Produto.find(filtro)
      .sort({ criado_em: -1 })
      .skip(skip)
      .limit(Number(limite)),
    Produto.countDocuments(filtro),
  ]);

  return { produtos, total };
}

async function buscarPorId(id) {
  return Produto.findById(id);
}

async function buscarPorSku(sku) {
  return Produto.findOne({ sku });
}

async function criar(dados) {
  const produto = new Produto(dados);
  return produto.save();
}

async function atualizar(id, dados) {
  return Produto.findByIdAndUpdate(id, dados, {
    new: true,         // retorna o doc atualizado
    runValidators: true,
  });
}

async function remover(id) {
  return Produto.findByIdAndDelete(id);
}

async function listarCategorias() {
  return Produto.distinct('categoria');
}

module.exports = {
  buscarTodos,
  buscarPorId,
  buscarPorSku,
  criar,
  atualizar,
  remover,
  listarCategorias,
};
