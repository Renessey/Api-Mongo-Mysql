/**
 * Formata uma resposta de erro padronizada.
 */
function respostaErro(mensagem, codigoHttp = 500, detalhes = null) {
  const corpo = { sucesso: false, mensagem };
  if (detalhes) corpo.detalhes = detalhes;
  return { codigoHttp, corpo };
}

module.exports = { respostaErro };
