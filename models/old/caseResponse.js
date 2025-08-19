// models/caseResponse.js
module.exports = (sequelize, DataTypes) => {
  const CaseResponse = sequelize.define('CaseResponse', {
    case_id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true },
    first_response_at: { type: DataTypes.DATE, allowNull: true },
    final_response_at: { type: DataTypes.DATE, allowNull: true },
  }, {
    tableName: 'case_responses',
    underscored: true,
    timestamps: true
  });

  CaseResponse.associate = models => {
    CaseResponse.belongsTo(models.Case, {
      foreignKey: 'case_id',
      as: 'Case'
    });
  };

  return CaseResponse;
};
