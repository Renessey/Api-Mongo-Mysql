const { Op } = require('sequelize');
const Cliente = require('../modelo');

/**
 * Repositório de Clientes — MySQL
 * Responsável pelo acesso direto ao banco de dados.
 */

async function buscarTodos({ pagina = 1, limite = 10, busca = '' }) {
  const offset = (pagina - 1) * limite;

  const condicao = busca
    ? {
        [Op.or]: [
          { nome: { [Op.like]: `%${busca}%` } },
          { email: { [Op.like]: `%${busca}%` } },
        ],
      }
    : {};

  const { rows: clientes, count: total } = await Cliente.findAndCountAll({
    where: condicao,
    limit: Number(limite),
    offset,
    order: [['created_at', 'DESC']],
  });

  return { clientes, total };
}

async function buscarPorId(id) {
  return Cliente.findByPk(id);
}

async function buscarPorEmail(email) {
  return Cliente.findOne({ where: { email } });
}

async function criar(dados) {
  return Cliente.create(dados);
}

async function atualizar(id, dados) {
  const cliente = await Cliente.findByPk(id);
  if (!cliente) return null;
  return cliente.update(dados);
}

async function remover(id) {
  const cliente = await Cliente.findByPk(id);
  if (!cliente) return null;
  await cliente.destroy();
  return cliente;
}

module.exports = {
  buscarTodos,
  buscarPorId,
  buscarPorEmail,
  criar,
  atualizar,
  remover,
};
