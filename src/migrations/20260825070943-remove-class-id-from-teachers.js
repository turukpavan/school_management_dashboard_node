'use strict';

/** @type {import('sequelize-cli').Migration} */

module.exports = {

    async up(queryInterface, Sequelize) {

        await queryInterface.removeColumn(
            'teachers',
            'class_id'
        );

    },

    async down(queryInterface, Sequelize) {

        await queryInterface.addColumn(
            'teachers',
            'class_id',
            {
                type: Sequelize.INTEGER,
                allowNull: true,

                references: {
                    model: 'classes',
                    key: 'id'
                },

                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            }
        );

    }

};