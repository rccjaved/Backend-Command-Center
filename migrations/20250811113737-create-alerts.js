// migrations/202508110004-create-and-seed-alerts.js

'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Create table
    await queryInterface.createTable('alerts', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      totalAlerts: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      breakdown: {
        type: Sequelize.JSON,
        allowNull: false,
        defaultValue: Sequelize.literal('[]')
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      }
    });

    // Insert default data (seed)
    await queryInterface.bulkInsert('alerts', [
      {
        totalAlerts: 4,
        breakdown: JSON.stringify([
          {
            title: "Server is unreachable",
            message: "Server is unreachable Server is unreachable Server is unreachable Server is unreachable Server is unreachable ",
            severityName: "Critical",
            count: 1,
            time: "1 min ago"
          },
          {
            title: "CPU usage above 80%",
            message: "Server is unreachable Server is unreachable Server is unreachable Server is unreachable Server is unreachable ",
            severityName: "High",
            count: 1,
            time: "1 min ago"
          },
          {
            title: "Daily backup completed",
            message: "Server is unreachable Server is unreachable Server is unreachable Server is unreachable Server is unreachable ",
            severityName: "Low",
            count: 1,
            time: "1 min ago"
          },
          {
            title: "Doloribus ad in sequ",
            message: "Server is unreachable Server is unreachable Server is unreachable Server is unreachable Server is unreachable ",
            severityName: "Low",
            count: 1,
            time: "1 min ago"
          }
        ]),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('alerts');
  }
};