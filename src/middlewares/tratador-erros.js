const ErroAplicacao = require('../utilitarios/erro-aplicacao');

/**
 * Middleware global de tratamento de erros.
 * Deve ser registrado por último no Express.
 */
// eslint-disable-next-line no-unused-vars
function tratadorDeErros(erro, req, res, next) {
  // Erros esperados da aplicação
  if (erro instanceof ErroAplicacao) {
    return res.status(erro.codigoHttp).json({
      sucesso: false,
      mensagem: erro.message,
    });
  }

  // Erros de validação do Sequelize
  if (erro.name === 'SequelizeValidationError' || erro.name === 'SequelizeUniqueConstraintError') {
    const detalhes = erro.errors.map((e) => e.message);
    return res.status(422).json({
      sucesso: false,
      mensagem: 'Erro de validação nos dados enviados.',
      detalhes,
    });
  }

  // Erros de validação do Mongoose
  if (erro.name === 'ValidationError') {
    const detalhes = Object.values(erro.errors).map((e) => e.message);
    return res.status(422).json({
      sucesso: false,
      mensagem: 'Erro de validação nos dados enviados.',
      detalhes,
    });
  }

  // ID inválido no MongoDB
  if (erro.name === 'CastError' && erro.kind === 'ObjectId') {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'ID informado é inválido.',
    });
  }

  // Erro genérico não tratado
  console.error('[ERRO NÃO TRATADO]', erro);
  return res.status(500).json({
    sucesso: false,
    mensagem: 'Erro interno no servidor. Tente novamente mais tarde.',
  });
}

module.exports = tratadorDeErros;
