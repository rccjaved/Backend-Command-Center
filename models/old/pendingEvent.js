// models/pendingEvent.js
module.exports = (sequelize, DataTypes) => {
  const PendingEvent = sequelize.define('PendingEvent', {
    id:           { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    case_id:      { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    is_first_time:{ type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    pending_at:   { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  }, {
    tableName: 'pending_events',
    underscored: true,
    timestamps: true
  });

  PendingEvent.associate = models => {
    PendingEvent.belongsTo(models.Case, {
      foreignKey: 'case_id',
      as: 'case'
    });
  };

  return PendingEvent;
};
