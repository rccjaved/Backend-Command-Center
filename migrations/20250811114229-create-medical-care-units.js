// migrations/202508110005-create-and-seed-medical-care-units.js

'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Create table
    await queryInterface.createTable('medicalcareunits', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      ascPercentage: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: '0.0'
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
    await queryInterface.bulkInsert('medicalcareunits', [
      {
        ascPercentage: '76.0',
        breakdown: JSON.stringify([
          {
            category: 'Automatic',
            pct: 60
          },
          {
            category: 'Manual',
            pct: 40
          },
          {
            category: 'ASC Capacity',
            pct: 76
          }
        ]),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('medicalcareunits');
  }
};