'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('cases_rejected_response', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      total_rejected: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      breakdown: {
        // use JSON (MySQL 5.7+ / Postgres) — leave allowNull true and seed explicitly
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

    // seed single row (stringify breakdown for MySQL safety)
    await queryInterface.bulkInsert('cases_rejected_response', [
      {
        total_rejected: 3,
        breakdown: JSON.stringify([
          { category: "Policy", count: 2, pct: 66.7 },
          { category: "Medical", count: 1, pct: 33.3 }
        ]),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('cases_rejected_response');
  }
};
