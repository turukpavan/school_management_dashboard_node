"use strict";

/** @type {import('sequelize-cli').Migration} */

module.exports = {

    async up(queryInterface, Sequelize) {

        await queryInterface.createTable("teacher_subjects", {

            id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true,
                autoIncrement: true
            },

            teacher_id: {
                type: Sequelize.INTEGER,
                allowNull: false,

                references: {
                    model: "teachers",
                    key: "id"
                },

                onUpdate: "CASCADE",
                onDelete: "CASCADE"
            },

            subject_id: {
                type: Sequelize.INTEGER,
                allowNull: false,

                references: {
                    model: "subjects",
                    key: "id"
                },

                onUpdate: "CASCADE",
                onDelete: "CASCADE"
            },

            createdAt: {
                type: Sequelize.DATE,
                allowNull: false,

                defaultValue:
                    Sequelize.literal("CURRENT_TIMESTAMP")
            },

            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false,

                defaultValue:
                    Sequelize.literal(
                        "CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"
                    )
            }

        });

    },


    async down(queryInterface, Sequelize) {

        await queryInterface.dropTable("teacher_subjects");

    }

};