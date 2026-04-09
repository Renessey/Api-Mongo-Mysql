const { Router } = require('express');
const controlador = require('../controlador/produtos.controlador');

const rotas = Router();

/**
 * Rotas de Produtos — MongoDB
 *
 * GET    /produtos              → listar todos (paginado + busca + categoria)
 * GET    /produtos/categorias   → listar categorias únicas
 * GET    /produtos/:id          → buscar por ID
 * POST   /produtos              → criar novo produto
 * PUT    /produtos/:id          → atualizar produto
 * DELETE /produtos/:id          → remover produto
 */
rotas.get('/categorias',  controlador.listarCategorias);
rotas.get('/',            controlador.listar);
rotas.get('/:id',         controlador.buscarUm);
rotas.post('/',           controlador.criar);
rotas.put('/:id',         controlador.atualizar);
rotas.delete('/:id',      controlador.remover);

module.exports = rotas;
