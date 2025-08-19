// models/currentrequest.js

'use strict';

module.exports = (sequelize, DataTypes) => {
    const CurrentRequest = sequelize.define('CurrentRequest', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        totalCurrent: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
        byLevel: { type: DataTypes.JSON, allowNull: false },
        createdAt: { type: DataTypes.DATE },
        updatedAt: { type: DataTypes.DATE }
    }, {
        tableName: 'current_requests',
        timestamps: true
    });

    // Helper to return API-shaped response
    CurrentRequest.getApiResponse = async function () {
        const row = await this.findOne({
            attributes: [
                'totalCurrent',
                'byLevel'
            ],
            order: [['createdAt', 'DESC']]
        });

        if (!row) {
            return {
                totalCurrent: 0,
                byLevel: []
            };
        }

        const emptyMonths = () => Array.from({ length: 12 }, (_, i) => ({
            month: i + 1,
            count: 0
        }));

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

        let byLevelData = row.byLevel;
        if (typeof byLevelData === 'string') {
            try {
                byLevelData = JSON.parse(byLevelData);
            } catch (e) {
                byLevelData = [];
            }
        }

        const processedByLevel = Array.isArray(byLevelData) ? byLevelData.map(levelItem => ({
            level: Number(levelItem.level || 0),
            count: Number(levelItem.count || 0),
            monthly: fillMonths(levelItem.monthly)
        })) : [];

        return {
            totalCurrent: Number(row.totalCurrent || 0),
            byLevel: processedByLevel
        };
    };

    return CurrentRequest;
};