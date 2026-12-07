import { DataTypes } from 'sequelize'
import { sequelize } from './database'
import { Filme } from './Filme'

// Model: tabela "Comentarios" (createdAt é usado como a data do comentário)
export const Comentario = sequelize.define('Comentario', {
  nome: { type: DataTypes.STRING, allowNull: false }, // autor: sempre o nome do usuário logado
  texto: { type: DataTypes.TEXT, allowNull: false },
  usuarioId: { type: DataTypes.INTEGER }, // dono do comentário: só ele pode editar e excluir
})


Filme.hasMany(Comentario)
Comentario.belongsTo(Filme)
