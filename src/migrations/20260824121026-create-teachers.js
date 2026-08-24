'use strict';

/** @type {import('sequelize-cli').Migration} */

module.exports = {

    async up(queryInterface, Sequelize) {

        await queryInterface.createTable('teachers', {

            id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true,
                autoIncrement: true
            },

            school_id: {
                type: Sequelize.INTEGER,
                allowNull: false,

                references: {
                    model: 'schools',
                    key: 'id'
                },

                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },

            class_id: {
                type: Sequelize.INTEGER,
                allowNull: false,

                references: {
                    model: 'classes',
                    key: 'id'
                },

                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },

            name: {
                type: Sequelize.STRING,
                allowNull: false
            },

            email: {
                type: Sequelize.STRING,
                allowNull: false,

                unique: true
            },

            address: {
                type: Sequelize.TEXT,
                allowNull: false
            },

            phone: {
                type: Sequelize.STRING,
                allowNull: false
            },

            createdAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },

            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal(
                    'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
                )
            }

        });

    },


    async down(queryInterface, Sequelize) {

        await queryInterface.dropTable('teachers');

    }

};