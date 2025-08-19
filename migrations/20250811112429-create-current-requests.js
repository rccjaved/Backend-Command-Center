// migrations/202508110003-create-and-seed-current-requests.js

'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Create table
    await queryInterface.createTable('current_requests', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      totalCurrent: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      byLevel: {
        type: Sequelize.JSON,
        allowNull: false,
        defaultValue: []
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
    await queryInterface.bulkInsert('current_requests', [
      {
        totalCurrent: 125004,
        byLevel: JSON.stringify([
          {
            level: 1,
            count: 3,
            monthly: [
              { month: 1, count: 0 }, { month: 2, count: 0 }, { month: 3, count: 0 },
              { month: 4, count: 0 }, { month: 5, count: 0 }, { month: 6, count: 0 },
              { month: 7, count: 1 }, { month: 8, count: 2 }, { month: 9, count: 0 },
              { month: 10, count: 0 }, { month: 11, count: 0 }, { month: 12, count: 0 }
            ]
          },
          {
            level: 2,
            count: 125001,
            monthly: [
              { month: 1, count: 0 }, { month: 2, count: 0 }, { month: 3, count: 0 },
              { month: 4, count: 0 }, { month: 5, count: 0 }, { month: 6, count: 0 },
              { month: 7, count: 1 }, { month: 8, count: 125000 }, { month: 9, count: 0 },
              { month: 10, count: 0 }, { month: 11, count: 0 }, { month: 12, count: 0 }
            ]
          }
        ]),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('current_requests');
  }
};