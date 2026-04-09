const express = require('express');

const loggerRequisicao  = require('./middlewares/logger');
const tratadorDeErros   = require('./middlewares/tratador-erros');
const rotasClientes     = require('./modulos/clientes/rotas/clientes.rotas');
const rotasProdutos     = require('./modulos/produtos/rotas/produtos.rotas');

const app = express();

// ─── Middlewares globais ────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerRequisicao);

// ─── Rota de saúde ─────────────────────────────────────────────────────────
app.get('/saude', (req, res) => {
  res.json({
    sucesso: true,
    servico: 'API Dual-Banco',
    ambiente: process.env.AMBIENTE || 'desconhecido',
    hora: new Date().toISOString(),
  });
});

// ─── Rotas da aplicação ─────────────────────────────────────────────────────
app.use('/clientes', rotasClientes);   // MySQL
app.use('/produtos', rotasProdutos);   // MongoDB

// ─── Rota não encontrada ────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ sucesso: false, mensagem: 'Rota não encontrada.' });
});

// ─── Tratamento de erros (sempre por último) ─────────────────────────────────
app.use(tratadorDeErros);

module.exports = app;
