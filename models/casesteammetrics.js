'use strict';

module.exports = (sequelize, DataTypes) => {
  const CasesTeamMetrics = sequelize.define('CasesTeamMetrics', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    totalTeams: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'total_teams' },

    recoveryCount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'recovery_count' },
    recoveryPct:   { type: DataTypes.FLOAT,   allowNull: false, defaultValue: 0, field: 'recovery_pct' },
    recoveryChange:{ type: DataTypes.FLOAT,   allowNull: false, defaultValue: 0, field: 'recovery_change' },
    monthlyRecovery:{ type: DataTypes.JSON,   allowNull: true, field: 'monthly_recovery' },

    reworkCount:   { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'rework_count' },
    reworkChange:  { type: DataTypes.FLOAT,   allowNull: false, defaultValue: 0, field: 'rework_change' },
    reworkPct:     { type: DataTypes.FLOAT,   allowNull: false, defaultValue: 0, field: 'rework_pct' },
    monthlyRework: { type: DataTypes.JSON,    allowNull: true, field: 'monthly_rework' },

    rejectionCount:  { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'rejection_count' },
    rejectionChange: { type: DataTypes.FLOAT,   allowNull: false, defaultValue: 0, field: 'rejection_change' },
    rejectionPct:    { type: DataTypes.FLOAT,   allowNull: false, defaultValue: 0, field: 'rejection_pct' },
    monthlyRejection: { type: DataTypes.JSON,   allowNull: true, field: 'monthly_rejection' },

    createdAt: { type: DataTypes.DATE, field: 'created_at' },
    updatedAt: { type: DataTypes.DATE, field: 'updated_at' }
  }, {
    tableName: 'cases_team_metrics',
    underscored: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  // Helper to return API-shaped response
  CasesTeamMetrics.getApiResponse = async function() {
    const row = await this.findOne({
      attributes: [
        'totalTeams',
        'recoveryCount', 'recoveryPct', 'recoveryChange', 'monthlyRecovery',
        'reworkCount', 'reworkChange', 'reworkPct', 'monthlyRework',
        'rejectionCount', 'rejectionChange', 'rejectionPct', 'monthlyRejection'
      ]
    });

    const emptyMonths = () => Array.from({ length: 12 }, (_, i) => ({ month: i + 1, count: 0 }));

    if (!row) {
      return {
        totalTeams: 0,
        recoveryCount: 0, recoveryPct: 0, recoveryChange: 0, monthlyRecovery: emptyMonths(),
        reworkCount: 0, reworkChange: 0, reworkPct: 0, monthlyRework: emptyMonths(),
        rejectionCount: 0, rejectionChange: 0, rejectionPct: 0, monthlyRejection: emptyMonths()
      };
    }

    const parseJSON = (v) => {
      if (Array.isArray(v)) return v;
      try { return JSON.parse(v || '[]'); } catch (e) { return []; }
    };

    const fillMonths = (arr) => {
      const filled = emptyMonths();
      if (Array.isArray(arr)) {
        arr.forEach(m => {
          if (m && typeof m.month === 'number' && typeof m.count === 'number') {
            const idx = m.month - 1;
            if (idx >= 0 && idx < 12) filled[idx] = { month: m.month, count: m.count };
          }
        });
      }
      return filled;
    };

    const monthlyRecovery = fillMonths(parseJSON(row.monthlyRecovery));
    const monthlyRework = fillMonths(parseJSON(row.monthlyRework));
    const monthlyRejection = fillMonths(parseJSON(row.monthlyRejection));

    return {
      totalTeams: Number(row.totalTeams || 0),
      recoveryCount: Number(row.recoveryCount || 0),
      recoveryPct: Number(row.recoveryPct || 0),
      recoveryChange: Number(row.recoveryChange || 0),
      monthlyRecovery,

      reworkCount: Number(row.reworkCount || 0),
      reworkChange: Number(row.reworkChange || 0),
      reworkPct: Number(row.reworkPct || 0),
      monthlyRework,

      rejectionCount: Number(row.rejectionCount || 0),
      rejectionChange: Number(row.rejectionChange || 0),
      rejectionPct: Number(row.rejectionPct || 0),
      monthlyRejection
    };
  };

  return CasesTeamMetrics;
};
