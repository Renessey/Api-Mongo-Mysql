const repositorio = require('../repositorio/produtos.repositorio');
const ErroAplicacao = require('../../../utilitarios/erro-aplicacao');

/**
 * Serviço de Produtos
 * Contém as regras de negócio relacionadas a produtos.
 */

async function listarProdutos(filtros) {
  const { produtos, total } = await repositorio.buscarTodos(filtros);
  const { pagina = 1, limite = 10 } = filtros;

  return {
    dados: produtos,
    paginacao: {
      total,
      pagina: Number(pagina),
      limite: Number(limite),
      totalPaginas: Math.ceil(total / limite),
    },
  };
}

async function obterProduto(id) {
  const produto = await repositorio.buscarPorId(id);
  if (!produto) throw new ErroAplicacao('Produto não encontrado.', 404);
  return produto;
}

async function cadastrarProduto(dados) {
  if (dados.sku) {
    const skuExistente = await repositorio.buscarPorSku(dados.sku);
    if (skuExistente) {
      throw new ErroAplicacao('Já existe um produto com este SKU.', 409);
    }
  }
  return repositorio.criar(dados);
}

async function editarProduto(id, dados) {
  await obterProduto(id);

  if (dados.sku) {
    const skuExistente = await repositorio.buscarPorSku(dados.sku);
    if (skuExistente && String(skuExistente._id) !== String(id)) {
      throw new ErroAplicacao('Este SKU já pertence a outro produto.', 409);
    }
  }

  return repositorio.atualizar(id, dados);
}

async function excluirProduto(id) {
  await obterProduto(id);
  return repositorio.remover(id);
}

async function obterCategorias() {
  return repositorio.listarCategorias();
}

module.exports = {
  listarProdutos,
  obterProduto,
  cadastrarProduto,
  editarProduto,
  excluirProduto,
  obterCategorias,
};
