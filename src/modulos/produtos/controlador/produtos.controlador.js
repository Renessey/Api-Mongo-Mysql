const servico = require('../servico/produtos.servico');

/**
 * Controlador de Produtos
 * Lida com as requisições HTTP e delega ao serviço.
 */

async function listar(req, res, next) {
  try {
    const resultado = await servico.listarProdutos(req.query);
    res.json({ sucesso: true, ...resultado });
  } catch (erro) {
    next(erro);
  }
}

async function buscarUm(req, res, next) {
  try {
    const produto = await servico.obterProduto(req.params.id);
    res.json({ sucesso: true, dados: produto });
  } catch (erro) {
    next(erro);
  }
}

async function criar(req, res, next) {
  try {
    const produto = await servico.cadastrarProduto(req.body);
    res.status(201).json({ sucesso: true, dados: produto });
  } catch (erro) {
    next(erro);
  }
}

async function atualizar(req, res, next) {
  try {
    const produto = await servico.editarProduto(req.params.id, req.body);
    res.json({ sucesso: true, dados: produto });
  } catch (erro) {
    next(erro);
  }
}

async function remover(req, res, next) {
  try {
    await servico.excluirProduto(req.params.id);
    res.json({ sucesso: true, mensagem: 'Produto removido com sucesso.' });
  } catch (erro) {
    next(erro);
  }
}

async function listarCategorias(req, res, next) {
  try {
    const categorias = await servico.obterCategorias();
    res.json({ sucesso: true, dados: categorias });
  } catch (erro) {
    next(erro);
  }
}

module.exports = { listar, buscarUm, criar, atualizar, remover, listarCategorias };
