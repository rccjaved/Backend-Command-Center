'use strict';
module.exports = (sequelize, DataTypes) => {
  const PendingReport = sequelize.define('PendingReport', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    totalPending: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'totalPending' },
    firstTime: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'firstTime' },
    monthlyFirstTime: { type: DataTypes.JSON, allowNull: false, field: 'monthlyFirstTime' },
    repeat: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'repeat' },
    monthlyRepeat: { type: DataTypes.JSON, allowNull: false, field: 'monthlyRepeat' },
    createdAt: { type: DataTypes.DATE, field: 'createdAt' },
    updatedAt: { type: DataTypes.DATE, field: 'updatedAt' }
  }, {
    tableName: 'pendingreports',
    underscored: true,
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  });
  // Helper to return API-shaped response
  PendingReport.getApiResponse = async function () {
    const row = await this.findOne({
      attributes: [
        'totalPending',
        'firstTime',
        'monthlyFirstTime',
        'repeat',
        'monthlyRepeat'
      ],
      order: [['createdAt', 'DESC']]
    });
    const emptyMonths = () => Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      count: 0
    }));
    if (!row) {
      return {
        totalPending: 0,
        firstTime: 0,
        monthlyFirstTime: emptyMonths(),
        repeat: 0,
        monthlyRepeat: emptyMonths()
      };
    }
    const fillMonths = (arr) => {
      let data = arr;
      if (typeof arr === 'string') {
        try {
          data = JSON.parse(arr);
        } catch (e) {
          data = [];
        }
      }
      const filled = emptyMonths();
      if (Array.isArray(data)) {
        data.forEach(m => {
          if (m && typeof m.month === 'number' && typeof m.count === 'number') {
            const idx = m.month - 1;
            if (idx >= 0 && idx < 12) {
              filled[idx] = { month: m.month, count: m.count };
            }
          }
        });
      }
      return filled;
    };
    return {
      totalPending: Number(row.totalPending || 0),
      firstTime: Number(row.firstTime || 0),
      monthlyFirstTime: fillMonths(row.monthlyFirstTime),
      repeat: Number(row.repeat || 0),
      monthlyRepeat: fillMonths(row.monthlyRepeat)
    };
  };
  return PendingReport;
};