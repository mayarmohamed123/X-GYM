'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('members', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      fullName: { type: Sequelize.STRING(160), allowNull: false },
      phone: { type: Sequelize.STRING(32), allowNull: false, unique: true },
      email: { type: Sequelize.STRING(191), allowNull: true },
      age: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true },
      gender: { type: Sequelize.STRING(32), allowNull: true },
      status: { type: Sequelize.STRING(32), allowNull: false, defaultValue: 'ACTIVE' },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    });
    await queryInterface.addIndex('members', ['status']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('members');
  },
};
