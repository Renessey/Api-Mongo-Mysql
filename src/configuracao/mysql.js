const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.MYSQL_BANCO,
  process.env.MYSQL_USUARIO,
  process.env.MYSQL_SENHA,
  {
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORTA) || 3306,
    dialect: 'mysql',
    logging: process.env.AMBIENTE === 'desenvolvimento'
      ? (sql) => console.log(`[MySQL] ${sql}`)
      : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: false,
    },
  }
);

/**
 * Testa e sincroniza a conexão com o MySQL.
 * Cria as tabelas se ainda não existirem.
 */
async function conectarMySQL() {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  console.log('✅  MySQL conectado e tabelas sincronizadas.');
}

module.exports = { sequelize, conectarMySQL };
