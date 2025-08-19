// migrations/20250811_create_cases_api_response.js
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('cases', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      // use BIGINT for safety
      totalReviewed: {
        type: Sequelize.STRING(255),
        allowNull: false,
        defaultValue: 0
      },
      // keep KPI fields flat OR store as JSON (see note below)
      rt10Count: { type: Sequelize.INTEGER, defaultValue: 0 },
      rt10Pct:   { type: Sequelize.FLOAT,   defaultValue: 0 },
      rt10Pct2:  { type: Sequelize.FLOAT,   defaultValue: 0 },
      rt60Count: { type: Sequelize.INTEGER, defaultValue: 0 },
      rt60Pct:   { type: Sequelize.FLOAT,   defaultValue: 0 },
      rt60Pct2:  { type: Sequelize.FLOAT,   defaultValue: 0 },

      // monthly as JSON (no default if using MySQL; we'll seed row below)
      monthly: {
        type: Sequelize.JSON,
        allowNull: true
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });

    // seed the single dummy row so consumers immediately see the expected shape
    await queryInterface.bulkInsert('cases', [
      {
        totalReviewed: 509640,
        rt10Count: 8950,
        rt10Pct: 35,
        rt10Pct2: 22,
        rt60Count: 626,
        rt60Pct: 1520,
        rt60Pct2: 24,
        monthly: JSON.stringify([
          { month: 1, count: 500 }, { month: 2, count: 1000 }, { month: 3, count: 700 },
          { month: 4, count: 300 }, { month: 5, count: 900 }, { month: 6, count: 400 },
          { month: 7, count: 2000 }, { month: 8, count: 1800 }, { month: 9, count: 2500 },
          { month: 10, count: 600 }, { month: 11, count: 2000 }, { month: 12, count: 1000 }
        ]),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('cases');
  }
};
