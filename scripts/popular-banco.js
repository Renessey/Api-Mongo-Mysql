require('dotenv').config();

const { conectarMySQL }   = require('../src/configuracao/mysql');
const { conectarMongoDB } = require('../src/configuracao/mongodb');
const Cliente             = require('../src/modulos/clientes/modelo');
const Produto             = require('../src/modulos/produtos/modelo');

// ─── Dados de exemplo ──────────────────────────────────────────────────────

const clientesExemplo = [
  { nome: 'Ana Paula Ferreira',  email: 'ana.ferreira@email.com',  cpf: '123.456.789-00', telefone: '(11) 91234-5678' },
  { nome: 'Bruno Costa Lima',    email: 'bruno.lima@email.com',    cpf: '234.567.890-11', telefone: '(21) 98765-4321' },
  { nome: 'Carla Santos Rocha',  email: 'carla.rocha@email.com',   cpf: '345.678.901-22', telefone: '(31) 97654-3210' },
  { nome: 'Diego Oliveira',      email: 'diego.oliveira@email.com', cpf: '456.789.012-33', telefone: '(41) 96543-2109' },
  { nome: 'Eduarda Mendes',      email: 'eduarda.mendes@email.com', cpf: '567.890.123-44', telefone: '(51) 95432-1098' },
];

const produtosExemplo = [
  {
    nome: 'Tênis Running Pro',
    descricao: 'Tênis para corrida com amortecimento avançado.',
    preco: 349.90,
    estoque: 50,
    categoria: 'Calçados',
    sku: 'TEN-RUN-001',
    atributos: { cor: 'Preto', tamanho: '42', marca: 'SpeedFoot' },
  },
  {
    nome: 'Camiseta Dry-Fit',
    descricao: 'Camiseta esportiva com tecido de secagem rápida.',
    preco: 79.90,
    estoque: 120,
    categoria: 'Vestuário',
    sku: 'CAM-DRY-002',
    atributos: { cor: 'Azul', tamanho: 'M', material: 'Poliéster' },
  },
  {
    nome: 'Garrafa Térmica 1L',
    descricao: 'Mantém a temperatura por até 12 horas.',
    preco: 129.90,
    estoque: 35,
    categoria: 'Acessórios',
    sku: 'GAR-TER-003',
    atributos: { cor: 'Prata', capacidade: '1 litro' },
  },
  {
    nome: 'Mochila Urbana 30L',
    descricao: 'Mochila resistente à água com compartimento para notebook.',
    preco: 249.90,
    estoque: 20,
    categoria: 'Bolsas',
    sku: 'MOC-URB-004',
    atributos: { cor: 'Cinza', volume: '30 litros' },
  },
  {
    nome: 'Relógio Esportivo GPS',
    descricao: 'Monitora distância, frequência cardíaca e pace.',
    preco: 899.00,
    estoque: 10,
    categoria: 'Eletrônicos',
    sku: 'REL-GPS-005',
    atributos: { cor: 'Preto', bateria: '7 dias', resistencia: '5ATM' },
  },
];

// ─── Execução ─────────────────────────────────────────────────────────────

async function popular() {
  try {
    console.log('\n🌱  Iniciando população dos bancos...\n');

    await Promise.all([conectarMySQL(), conectarMongoDB()]);

    // MySQL — Clientes
    await Cliente.destroy({ where: {}, truncate: true });
    const clientesCriados = await Cliente.bulkCreate(clientesExemplo);
    console.log(`✅  MySQL   → ${clientesCriados.length} clientes inseridos.`);

    // MongoDB — Produtos
    await Produto.deleteMany({});
    const produtosCriados = await Produto.insertMany(produtosExemplo);
    console.log(`✅  MongoDB → ${produtosCriados.length} produtos inseridos.`);

    console.log('\n🎉  Bancos populados com sucesso!\n');
    process.exit(0);
  } catch (erro) {
    console.error('\n❌  Erro ao popular os bancos:', erro.message);
    process.exit(1);
  }
}

popular();
