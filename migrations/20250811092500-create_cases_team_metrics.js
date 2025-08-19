'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('cases_team_metrics', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      total_teams: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },

      recovery_count: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      recovery_pct: {
        type: Sequelize.FLOAT,
        allowNull: false,
        defaultValue: 0
      },
      recovery_change: {
        type: Sequelize.FLOAT,
        allowNull: false,
        defaultValue: 0
      },
      monthly_recovery: {
        type: Sequelize.JSON,
        allowNull: true
      },

      rework_count: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      rework_change: {
        type: Sequelize.FLOAT,
        allowNull: false,
        defaultValue: 0
      },
      rework_pct: {
        type: Sequelize.FLOAT,
        allowNull: false,
        defaultValue: 0
      },
      monthly_rework: {
        type: Sequelize.JSON,
        allowNull: true
      },

      rejection_count: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      rejection_change: {
        type: Sequelize.FLOAT,
        allowNull: false,
        defaultValue: 0
      },
      rejection_pct: {
        type: Sequelize.FLOAT,
        allowNull: false,
        defaultValue: 0
      },
      monthly_rejection: {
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

    // Seed one row (stringify JSON for MySQL safety)
    await queryInterface.bulkInsert('cases_team_metrics', [
      {
        total_teams: 4,

        recovery_count: 3,
        recovery_pct: 5.7,
        recovery_change: 5.7,
        monthly_recovery: JSON.stringify([
          { month: 1, count: 0 },{ month: 2, count: 0 },{ month: 3, count: 0 },
          { month: 4, count: 0 },{ month: 5, count: 0 },{ month: 6, count: 0 },
          { month: 7, count: 0 },{ month: 8, count: 3 },{ month: 9, count: 0 },
          { month: 10, count: 0 },{ month: 11, count: 0 },{ month: 12, count: 0 }
        ]),

        rework_count: 1,
        rework_change: 5.7,
        rework_pct: 18,
        monthly_rework: JSON.stringify([
          { month: 1, count: 0 },{ month: 2, count: 0 },{ month: 3, count: 0 },
          { month: 4, count: 0 },{ month: 5, count: 0 },{ month: 6, count: 0 },
          { month: 7, count: 0 },{ month: 8, count: 1 },{ month: 9, count: 0 },
          { month: 10, count: 0 },{ month: 11, count: 0 },{ month: 12, count: 0 }
        ]),

        rejection_count: 2,
        rejection_change: 5.7,
        rejection_pct: 12,
        monthly_rejection: JSON.stringify([
          { month: 1, count: 0 },{ month: 2, count: 0 },{ month: 3, count: 0 },
          { month: 4, count: 0 },{ month: 5, count: 0 },{ month: 6, count: 0 },
          { month: 7, count: 0 },{ month: 8, count: 2 },{ month: 9, count: 0 },
          { month: 10, count: 0 },{ month: 11, count: 0 },{ month: 12, count: 0 }
        ]),

        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('cases_team_metrics');
  }
};
