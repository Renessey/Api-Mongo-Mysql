/**
 * Middleware de log de requisições.
 * Exibe método, rota e tempo de resposta no console.
 */
function loggerRequisicao(req, res, next) {
  const inicio = Date.now();

  res.on('finish', () => {
    const duracao = Date.now() - inicio;
    const cor = res.statusCode >= 400 ? '\x1b[31m' : '\x1b[32m'; // vermelho ou verde
    const reset = '\x1b[0m';
    console.log(
      `${cor}[${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${duracao}ms)${reset}`
    );
  });

  next();
}

module.exports = loggerRequisicao;
