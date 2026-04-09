const servico = require('../servico/clientes.servico');

/**
 * Controlador de Clientes
 * Lida com as requisições HTTP e delega ao serviço.
 */

async function listar(req, res, next) {
  try {
    const resultado = await servico.listarClientes(req.query);
    res.json({ sucesso: true, ...resultado });
  } catch (erro) {
    next(erro);
  }
}

async function buscarUm(req, res, next) {
  try {
    const cliente = await servico.obterCliente(req.params.id);
    res.json({ sucesso: true, dados: cliente });
  } catch (erro) {
    next(erro);
  }
}

async function criar(req, res, next) {
  try {
    const cliente = await servico.cadastrarCliente(req.body);
    res.status(201).json({ sucesso: true, dados: cliente });
  } catch (erro) {
    next(erro);
  }
}

async function atualizar(req, res, next) {
  try {
    const cliente = await servico.editarCliente(req.params.id, req.body);
    res.json({ sucesso: true, dados: cliente });
  } catch (erro) {
    next(erro);
  }
}

async function remover(req, res, next) {
  try {
    await servico.excluirCliente(req.params.id);
    res.json({ sucesso: true, mensagem: 'Cliente removido com sucesso.' });
  } catch (erro) {
    next(erro);
  }
}

module.exports = { listar, buscarUm, criar, atualizar, remover };
