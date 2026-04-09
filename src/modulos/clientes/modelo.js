const { DataTypes } = require('sequelize');
const { sequelize } = require('../../configuracao/mysql');

/**
 * Modelo Sequelize — tabela `clientes`
 * Armazenado no MySQL (banco relacional).
 */
const Cliente = sequelize.define(
  'Cliente',
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING(120),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'O nome não pode ser vazio.' },
        len: { args: [2, 120], msg: 'O nome deve ter entre 2 e 120 caracteres.' },
      },
    },
    email: {
      type: DataTypes.STRING(180),
      allowNull: false,
      unique: { msg: 'Este e-mail já está cadastrado.' },
      validate: {
        isEmail: { msg: 'Informe um e-mail válido.' },
      },
    },
    telefone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    cpf: {
      type: DataTypes.STRING(14),
      allowNull: false,
      unique: { msg: 'Este CPF já está cadastrado.' },
      validate: {
        notEmpty: { msg: 'O CPF não pode ser vazio.' },
      },
    },
    ativo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'clientes',
    comment: 'Tabela de cadastro de clientes',
  }
);

module.exports = Cliente;
