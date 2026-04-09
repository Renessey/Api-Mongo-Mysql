const mongoose = require('mongoose');

const MONGO_URI =
  `mongodb://${process.env.MONGO_USUARIO}:${process.env.MONGO_SENHA}` +
  `@${process.env.MONGO_HOST}:${process.env.MONGO_PORTA}` +
  `/${process.env.MONGO_BANCO}?authSource=admin`;

/**
 * Estabelece conexão com o MongoDB via Mongoose.
 * Emite eventos de conexão/desconexão no console.
 */
async function conectarMongoDB() {
  mongoose.connection.on('connected', () =>
    console.log('✅  MongoDB conectado.')
  );
  mongoose.connection.on('disconnected', () =>
    console.warn('⚠️   MongoDB desconectado.')
  );
  mongoose.connection.on('error', (erro) =>
    console.error('❌  Erro no MongoDB:', erro.message)
  );

  await mongoose.connect(MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
  });
}

module.exports = { conectarMongoDB };
