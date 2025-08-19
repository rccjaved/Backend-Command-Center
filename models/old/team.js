// models/team.js
module.exports = (sequelize) => {
  const { DataTypes } = require('sequelize');
  return sequelize.define('Team', {
    id:          { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    name:        { type: DataTypes.STRING(100), allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
  }, { tableName: 'teams', underscored: true, timestamps: true });
};