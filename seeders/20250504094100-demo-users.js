'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const saltRounds = 10;

    const hashedPassword1 = await bcrypt.hash('adminpassword12345', saltRounds);
    const hashedPassword2 = await bcrypt.hash('userpassword12345', saltRounds);

    await queryInterface.bulkInsert('users', [
      {
        id: 1,
        name: 'Admin',
        email: 'admin@gmail.com',
        password: hashedPassword1,
        phone: '1112223333',
        role_id: 1, 
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()

      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: hashedPassword2,
        phone: '0987654321',
        role_id: 2,
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()
      },
      
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('users', null, {});
  }
};
