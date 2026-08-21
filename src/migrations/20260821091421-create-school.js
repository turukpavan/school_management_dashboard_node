'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
  
      await queryInterface.createTable('schools',
        { 
          id: {
            type : Sequelize.INTEGER,
            autoIncrement : true,
            primaryKey : true,
            allowNull : false
          },
          name : {
            type : Sequelize.STRING,
            allowNull : false,
          },
          address : {
            type : Sequelize.TEXT,
            allowNull : false
          },
          email : {
            type : Sequelize.STRING,
            unique : true,
            allowNull : true
          },
          phone : {
            type : Sequelize.STRING,
            allowNull : true,
          },
          createdAt : {
            type : Sequelize.DATE,
            allowNull : false,
            defaultValue : Sequelize.literal("CURRENT_TIMESTAMP")
          },
            updatedAt : {
            type : Sequelize.DATE,
            allowNull : false,
            defaultValue : Sequelize.literal("CURRENT_TIMESTAMP")
          }
        });
     
  },

  async down (queryInterface, Sequelize) {
   
      await queryInterface.dropTable('schools');
     
  }
};
