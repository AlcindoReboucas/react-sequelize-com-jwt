import { DataTypes } from 'sequelize'
import { sequelize } from './database'

// Model: descreve a tabela "Filmes" (o Sequelize cria id, createdAt e updatedAt sozinho)
export const Filme = sequelize.define('Filme', {
  titulo: { type: DataTypes.STRING, allowNull: false },
  ano: DataTypes.INTEGER,
  nota: DataTypes.FLOAT,
  sinopse: DataTypes.TEXT,

  capa: DataTypes.TEXT,
  // true = já assistido; todo filme novo começa como não assistido
  assistido: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
})
