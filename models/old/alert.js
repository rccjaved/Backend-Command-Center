// models/alert.js
module.exports = (sequelize, DataTypes) => {
  const Alert = sequelize.define("Alert", {
    id:          { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    severity_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    title:       { type: DataTypes.STRING(150), allowNull: false },
    message:     { type: DataTypes.TEXT, allowNull: false },
    is_read:     { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  }, {
    tableName:   "alerts",
    underscored: true,
    timestamps:  true,

    // Map Sequelize's createdAt → your created_at column:
    createdAt:   'created_at',
    // Disable Sequelize's updatedAt entirely:
    updatedAt:   false,
  });

  Alert.associate = models => {
    Alert.belongsTo(models.AlertSeverity, {
      foreignKey: "severity_id",
      as:        "severity"
    });
  };

  return Alert;
};
