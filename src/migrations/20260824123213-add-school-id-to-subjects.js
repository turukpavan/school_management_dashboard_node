'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {

    async up(queryInterface, Sequelize) {

        await queryInterface.addColumn(
            'subjects',
            'school_id',
            {
                type: Sequelize.INTEGER,
                allowNull: false,

                references: {
                    model: 'schools',
                    key: 'id'
                },

                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            }
        );

    },


    async down(queryInterface, Sequelize) {

        await queryInterface.removeColumn(
            'subjects',
            'school_id'
        );

    }

};