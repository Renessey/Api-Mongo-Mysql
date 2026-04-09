const { Router } = require('express');
const controlador = require('../controlador/clientes.controlador');

const rotas = Router();

/**
 * Rotas de Clientes — MySQL
 *
 * GET    /clientes          → listar todos (paginado + busca)
 * GET    /clientes/:id      → buscar por ID
 * POST   /clientes          → criar novo cliente
 * PUT    /clientes/:id      → atualizar cliente completo
 * DELETE /clientes/:id      → remover cliente
 */
rotas.get('/',     controlador.listar);
rotas.get('/:id',  controlador.buscarUm);
rotas.post('/',    controlador.criar);
rotas.put('/:id',  controlador.atualizar);
rotas.delete('/:id', controlador.remover);

module.exports = rotas;
