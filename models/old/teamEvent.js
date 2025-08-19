// models/teamEvent.js
module.exports = (sequelize, DataTypes) => {
  const TeamEvent = sequelize.define("TeamEvent", {
    id:        { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    team_id:   { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    type:      { 
      type: DataTypes.ENUM("recovery","rework","rejection"), 
      allowNull: false 
    },
    // (optionally: descriptions, timestamps, etc.)
  }, {
    tableName: "team_events",
    underscored: true,
    timestamps: true
  });

  TeamEvent.associate = (models) => {
    TeamEvent.belongsTo(models.Team, { foreignKey: "team_id", as: "team" });
  };

  return TeamEvent;
};
