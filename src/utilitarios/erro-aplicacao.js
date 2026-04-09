/**
 * Classe de erro customizada para a aplicação.
 * Permite definir código HTTP junto à mensagem.
 */
class ErroAplicacao extends Error {
  constructor(mensagem, codigoHttp = 500) {
    super(mensagem);
    this.name = 'ErroAplicacao';
    this.codigoHttp = codigoHttp;
  }
}

module.exports = ErroAplicacao;
