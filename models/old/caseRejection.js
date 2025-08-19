// models/caseRejection.js
module.exports = (sequelize, DataTypes) => {
  const CaseRejection = sequelize.define("CaseRejection", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    case_id: { type: DataTypes.INTEGER, allowNull: false },
    reason_id: { type: DataTypes.INTEGER, allowNull: false },
    rejected_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  }, {
    tableName: "case_rejections",
    underscored: true,
    timestamps: true
  });

  CaseRejection.associate = (models) => {
    // THIS is the key piece you’re missing:
    CaseRejection.belongsTo(models.Case, {
      foreignKey: "case_id",
      as: "case"
    });
    CaseRejection.belongsTo(models.RejectionReason, {
      foreignKey: "reason_id",
      as: "reason"
    });
    
  };

  return CaseRejection;
};
