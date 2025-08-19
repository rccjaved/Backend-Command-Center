// models/systemEvent.js
module.exports = (sequelize, DataTypes) => {
  const SystemEvent = sequelize.define("SystemEvent", {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    measuredAt: {
      type: DataTypes.DATE,
      allowNull: false
    },
    ascCapacityPct: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    automaticPct: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    manualPct: {
      type: DataTypes.FLOAT,
      allowNull: false
    }
  }, {
    tableName: "system_events",
    timestamps: true,       // uses createdAt, updatedAt columns
    underscored: false      // your column names are camelCase
  });

  return SystemEvent;
};
