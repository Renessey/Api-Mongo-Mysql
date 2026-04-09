const repositorio = require('../repositorio/clientes.repositorio');
const ErroAplicacao = require('../../../utilitarios/erro-aplicacao');

/**
 * Serviço de Clientes
 * Contém as regras de negócio relacionadas a clientes.
 */

async function listarClientes(filtros) {
  const { clientes, total } = await repositorio.buscarTodos(filtros);
  const { pagina = 1, limite = 10 } = filtros;

  return {
    dados: clientes,
    paginacao: {
      total,
      pagina: Number(pagina),
      limite: Number(limite),
      totalPaginas: Math.ceil(total / limite),
    },
  };
}

async function obterCliente(id) {
  const cliente = await repositorio.buscarPorId(id);
  if (!cliente) throw new ErroAplicacao('Cliente não encontrado.', 404);
  return cliente;
}

async function cadastrarCliente(dados) {
  const emailExistente = await repositorio.buscarPorEmail(dados.email);
  if (emailExistente) {
    throw new ErroAplicacao('Já existe um cliente cadastrado com este e-mail.', 409);
  }
  return repositorio.criar(dados);
}

async function editarCliente(id, dados) {
  await obterCliente(id); // garante que existe

  if (dados.email) {
    const emailExistente = await repositorio.buscarPorEmail(dados.email);
    if (emailExistente && String(emailExistente.id) !== String(id)) {
      throw new ErroAplicacao('Este e-mail já pertence a outro cliente.', 409);
    }
  }

  return repositorio.atualizar(id, dados);
}

async function excluirCliente(id) {
  await obterCliente(id);
  return repositorio.remover(id);
}

module.exports = {
  listarClientes,
  obterCliente,
  cadastrarCliente,
  editarCliente,
  excluirCliente,
};
