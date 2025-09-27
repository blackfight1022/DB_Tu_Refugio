const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Usuario extends Model {}

Usuario.init({
  id_usuario: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  apellidos: { type: DataTypes.STRING(150), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  contraseña: { type: DataTypes.STRING(255), allowNull: false },
  telefono: { type: DataTypes.STRING(20) },
  fecha_registro: { type: DataTypes.DATEONLY, allowNull: false },
  rol: { type: DataTypes.ENUM('turista','anfitrion','administrador'), allowNull: false }
}, {
  sequelize,
  modelName: 'Usuario',
  tableName: 'usuarios',
  timestamps: false
});

module.exports = Usuario;
