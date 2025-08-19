// models/alertSeverity.js
module.exports = (sequelize, DataTypes) => {
  const AlertSeverity = sequelize.define("AlertSeverity", {
    id:        { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    name:      { type: DataTypes.STRING(50), allowNull: false },
    sort_order:{ type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
  }, {
    tableName:       "alert_severities",
    freezeTableName: true,      // <— prevent any renaming / pluralization
    underscored:     true,
    timestamps:      true
  });

  AlertSeverity.associate = models => {
    AlertSeverity.hasMany(models.Alert, {
      foreignKey: "severity_id",
      as: "alerts"
    });
  };

  return AlertSeverity;
};
