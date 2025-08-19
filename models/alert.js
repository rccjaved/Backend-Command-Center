// models/alert.js

'use strict';

module.exports = (sequelize, DataTypes) => {
    const Alert = sequelize.define('Alert', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        totalAlerts: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
        breakdown: { type: DataTypes.JSON, allowNull: false },
        createdAt: { type: DataTypes.DATE },
        updatedAt: { type: DataTypes.DATE }
    }, {
        tableName: 'alerts',
        timestamps: true
    });

    // Helper to return API-shaped response
    Alert.getApiResponse = async function () {
        const row = await this.findOne({
            attributes: ['totalAlerts', 'breakdown'],
            order: [['createdAt', 'DESC']]
        });

        if (!row) {
            return {
                totalAlerts: 0,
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
            title: String(item.title || ''),
            message: String(item.message || ''),
            severityName: String(item.severityName || ''),
            count: Number(item.count || 0),
            time: String(item.time || '')
        })) : [];

        return {
            totalAlerts: Number(row.totalAlerts || 0),
            breakdown: processedBreakdown
        };
    };

    return Alert;
};