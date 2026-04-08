'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const tables = [
      'users',
      'trainers',
      'members',
      'subscriptions',
      'payments',
      'attendances',
      'classes',
      'expenses',
    ];

    for (const table of tables) {
      await queryInterface.addColumn(table, 'deletedAt', {
        type: Sequelize.DATE,
        allowNull: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const tables = [
      'users',
      'trainers',
      'members',
      'subscriptions',
      'payments',
      'attendances',
      'classes',
      'expenses',
    ];

    for (const table of tables) {
      await queryInterface.removeColumn(table, 'deletedAt');
    }
  },
};
