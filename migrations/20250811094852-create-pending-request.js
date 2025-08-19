// migrations/202508110002-create-and-seed-pending-reports.js
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Create table
    await queryInterface.createTable('pendingreports', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      totalPending: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      firstTime: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      monthlyFirstTime: {
        type: Sequelize.JSON,
        allowNull: false
      },
      repeat: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      monthlyRepeat: {
        type: Sequelize.JSON,
        allowNull: false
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
    await queryInterface.bulkInsert('pendingreports', [
      {
        totalPending: 2,
        firstTime: 1,
        monthlyFirstTime: JSON.stringify([
          { month: 1, count: 0 },{ month: 2, count: 0 },{ month: 3, count: 0 },
          { month: 4, count: 0 },{ month: 5, count: 0 },{ month: 6, count: 0 },
          { month: 7, count: 1 },{ month: 8, count: 0 },{ month: 9, count: 0 },
          { month: 10, count: 0 },{ month: 11, count: 0 },{ month: 12, count: 0 }
        ]),
        repeat: 1,
        monthlyRepeat: JSON.stringify([
          { month: 1, count: 0 },{ month: 2, count: 0 },{ month: 3, count: 0 },
          { month: 4, count: 0 },{ month: 5, count: 0 },{ month: 6, count: 0 },
          { month: 7, count: 1 },{ month: 8, count: 0 },{ month: 9, count: 0 },
          { month: 10, count: 0 },{ month: 11, count: 0 },{ month: 12, count: 0 }
        ]),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('pendingreports');
  }
};
