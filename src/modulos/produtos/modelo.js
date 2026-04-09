const { Schema, model } = require('mongoose');

/**
 * Schema Mongoose — coleção `produtos`
 * Armazenado no MongoDB (banco não-relacional).
 */
const ProdutoSchema = new Schema(
  {
    nome: {
      type: String,
      required: [true, 'O nome do produto é obrigatório.'],
      trim: true,
      minlength: [2, 'O nome deve ter pelo menos 2 caracteres.'],
      maxlength: [150, 'O nome pode ter no máximo 150 caracteres.'],
    },
    descricao: {
      type: String,
      trim: true,
      maxlength: [1000, 'A descrição pode ter no máximo 1000 caracteres.'],
    },
    preco: {
      type: Number,
      required: [true, 'O preço é obrigatório.'],
      min: [0, 'O preço não pode ser negativo.'],
    },
    estoque: {
      type: Number,
      default: 0,
      min: [0, 'O estoque não pode ser negativo.'],
    },
    categoria: {
      type: String,
      required: [true, 'A categoria é obrigatória.'],
      trim: true,
    },
    sku: {
      type: String,
      trim: true,
      unique: true,
      sparse: true, // permite múltiplos null
    },
    ativo: {
      type: Boolean,
      default: true,
    },
    atributos: {
      type: Schema.Types.Mixed, // campos livres (cor, tamanho, etc.)
      default: {},
    },
  },
  {
    timestamps: { createdAt: 'criado_em', updatedAt: 'atualizado_em' },
    versionKey: false,
    collection: 'produtos',
  }
);

// Índice de busca textual
ProdutoSchema.index({ nome: 'text', descricao: 'text', categoria: 'text' });

module.exports = model('Produto', ProdutoSchema);
