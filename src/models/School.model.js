'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

    class School extends Model {

        static associate(models) {
            // Define associations here if needed
        }
    }

    School.init(
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },

            name: {
                type: DataTypes.STRING,
                allowNull: false
            },

            address: {
                type: DataTypes.TEXT,
                allowNull: false
            },

            email: {
                type: DataTypes.STRING,
                allowNull: true,
                unique: true
            },

            phone: {
                type: DataTypes.STRING,
                allowNull: true
            }
        },
        {
            sequelize,
            modelName: 'School',
            tableName: 'schools',
            timestamps: true
        }
    );

    return School;
};