// models/rejectionReason.js
module.exports = (sequelize) => {
  const { DataTypes } = require('sequelize');
  return sequelize.define('RejectionReason', {
    id:       { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    name:     { type: DataTypes.STRING(100), allowNull: false },
    category: { type: DataTypes.ENUM('Policy','Medical'), allowNull: false },
  }, { tableName: 'rejection_reasons', underscored: true, timestamps: false });
};
