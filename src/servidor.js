require('dotenv').config();

const app                = require('./app');
const { conectarMySQL }  = require('./configuracao/mysql');
const { conectarMongoDB } = require('./configuracao/mongodb');

const PORTA = Number(process.env.PORTA_APP) || 3000;

async function inicializar() {
  try {
    console.log('\n🔌  Conectando aos bancos de dados...');

    // Conecta ambos os bancos em paralelo
    await Promise.all([
      conectarMySQL(),
      conectarMongoDB(),
    ]);

    app.listen(PORTA, () => {
      console.log(`\n🚀  Servidor rodando em http://localhost:${PORTA}`);
      console.log(`📋  Ambiente : ${process.env.AMBIENTE || 'não definido'}`);
      console.log('─────────────────────────────────────');
      console.log('  Rotas disponíveis:');
      console.log(`  GET  /saude              → status da API`);
      console.log(`  *    /clientes           → CRUD MySQL`);
      console.log(`  *    /produtos           → CRUD MongoDB`);
      console.log('─────────────────────────────────────\n');
    });
  } catch (erro) {
    console.error('\n❌  Falha ao iniciar o servidor:', erro.message);
    process.exit(1);
  }
}

// Encerramento gracioso
process.on('SIGTERM', () => {
  console.log('\n🛑  SIGTERM recebido. Encerrando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n🛑  SIGINT recebido. Encerrando servidor...');
  process.exit(0);
});

inicializar();
