'use strict';

module.exports = (sequelize, DataTypes) => {
  const CasesRejectedResponse = sequelize.define('CasesRejectedResponse', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: 'id'
    },
    totalRejected: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: 'total_rejected'
    },
    breakdown: {
      // keep as JSON at the model level
      type: DataTypes.JSON,
      allowNull: true,
      field: 'breakdown'
    },
    createdAt: {
      type: DataTypes.DATE,
      field: 'created_at'
    },
    updatedAt: {
      type: DataTypes.DATE,
      field: 'updated_at'
    }
  }, {
    tableName: 'cases_rejected_response',
    underscored: true,   // DB columns are snake_case
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  /**
   * Returns the API-shaped payload:
   * {
   *   totalRejected: number,
   *   breakdown: [ {category, count, pct}, ... ]
   * }
   */
  CasesRejectedResponse.getApiResponse = async function() {
    const row = await this.findOne({
      attributes: ['totalRejected', 'breakdown']
    });

    if (!row) {
      return {
        totalRejected: 0,
        breakdown: []
      };
    }

    // breakdown may be stored as JSON or string (MySQL)
    let breakdown = row.breakdown;
    if (!Array.isArray(breakdown)) {
      try {
        breakdown = JSON.parse(breakdown || '[]');
      } catch (e) {
        breakdown = [];
      }
    }

    return {
      totalRejected: Number(row.totalRejected || 0),
      breakdown
    };
  };

  return CasesRejectedResponse;
};
