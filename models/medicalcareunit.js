// models/medicalcareunit.js

'use strict';

module.exports = (sequelize, DataTypes) => {
  const MedicalCareUnit = sequelize.define('MedicalCareUnit', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    ascPercentage: { type: DataTypes.STRING, allowNull: false, defaultValue: '0.0' },
    breakdown: { type: DataTypes.JSON, allowNull: false },
    createdAt: { type: DataTypes.DATE },
    updatedAt: { type: DataTypes.DATE }
  }, {
    tableName: 'medicalcareunits',
    timestamps: true
  });

  // Helper to return API-shaped response
  MedicalCareUnit.getApiResponse = async function() {
    const row = await this.findOne({
      attributes: ['ascPercentage', 'breakdown'],
      order: [['createdAt', 'DESC']]
    });

    if (!row) {
      return {
        ascPercentage: '0.0',
        breakdown: []
      };
    }

    let breakdownData = row.breakdown;
    if (typeof breakdownData === 'string') {
      try {
        breakdownData = JSON.parse(breakdownData);
      } catch (e) {
        breakdownData = [];
      }
    }

    const processedBreakdown = Array.isArray(breakdownData) ? breakdownData.map(item => ({
      category: String(item.category || ''),
      pct: Number(item.pct || 0)
    })) : [];

    return {
      ascPercentage: String(row.ascPercentage || '0.0'),
      breakdown: processedBreakdown
    };
  };

  return MedicalCareUnit;
};