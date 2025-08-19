'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('system_events', {
      id:                  { type: Sequelize.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
      measuredAt:          { type: Sequelize.DATE, allowNull: false },
      ascCapacityPct:      { type: Sequelize.DECIMAL(5,2), allowNull: false },
      automaticPct:        { type: Sequelize.DECIMAL(5,2), allowNull: false },
      manualPct:           { type: Sequelize.DECIMAL(5,2), allowNull: false },
      createdAt:           { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updatedAt:           { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW }
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

      await queryInterface.dropTable('system_events');
  }
};
