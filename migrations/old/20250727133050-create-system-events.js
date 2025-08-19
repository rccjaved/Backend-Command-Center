// migrations/XXXXXX-create-system-events.js
'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('system_events', {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      measured_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      asc_capacity_pct: {
        type: Sequelize.DECIMAL(5,2),
        allowNull: false,
      },
      automatic_pct: {
        type: Sequelize.DECIMAL(5,2),
        allowNull: false,
      },
      manual_pct: {
        type: Sequelize.DECIMAL(5,2),
        allowNull: false,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('system_events');
  },
};