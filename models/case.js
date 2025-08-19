// models/case.js
'use strict';

module.exports = (sequelize, DataTypes) => {
    const Cases = sequelize.define('Cases', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        // in your model file (e.g. models/YourModel.js)
        totalReviewed: {
            type: DataTypes.STRING(255),   // varchar(255)
            allowNull: false,
            defaultValue: '0'             // default must be a string now
        },

        rt10Count: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        rt10Pct: {
            type: DataTypes.FLOAT,
            allowNull: false,
            defaultValue: 0
        },
        rt10Pct2: {
            type: DataTypes.FLOAT,
            allowNull: false,
            defaultValue: 0
        },
        rt60Count: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        rt60Pct: {
            type: DataTypes.FLOAT,
            allowNull: false,
            defaultValue: 0
        },
        rt60Pct2: {
            type: DataTypes.FLOAT,
            allowNull: false,
            defaultValue: 0
        },
        monthly: {
            // JSON works for Postgres and MySQL 5.7+. If you need a fallback to TEXT, change type.
            type: DataTypes.JSON,
            allowNull: true
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        updated_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'cases',
        // underscored: true,
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });


    return Cases;
};
